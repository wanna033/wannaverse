# Download public-domain colour plates from the 1890 Nursery Alice edition.
# Originals are cached outside the repository. Derived images retain attribution.
$ErrorActionPreference = 'Stop'
$cache = Join-Path $env:TEMP 'wannaverse-heritage-art'
New-Item -ItemType Directory -Force -Path $cache | Out-Null
$headers = @{'User-Agent'='WannaVerseArt/1.0 (educational illustration project)'}
$category = 'https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=Category%3AThe_Nursery_Alice_(1890)&cmnamespace=6&cmlimit=100&format=json'
$members = (Invoke-RestMethod -Uri $category -Headers $headers).query.categorymembers
$titles = @($members | Where-Object {
  $_.title -match '^File:John Tenniel - Illustration from The Nursery Alice \(1890\) - ' -and
  $_.title -notmatch 'cropped|\.png$|066110|c03756|c03757|A80108'
} | ForEach-Object title)
$titles += @(
  'File:Van Gogh - Starry Night - Google Art Project.jpg',
  'File:Gustave Guillaumet- Le Sahara.jpeg',
  'File:AlbertBierstadt-Sunrise in the Sierras 1872.jpg',
  'File:Mountainous Landscape by Moonlight 1871 Albert Bierstadt.jpg',
  'File:Bruno Liljefors - Fox in autumn landscape 1917.jpg',
  'File:Redoute - Rosa gallica flore giganteo.jpg',
  'File:Redoute - Rosa gallica purpuro-violacea magna.jpg',
  'File:Caspar David Friedrich - Waldinneres bei Mondschein.jpg',
  'File:Jan van der Heyden - Library Interior with Still Life.jpg',
  'File:The Great Wave at Kanagawa.jpg',
  'File:Albert de Marees - Coast at Night with Lighthouse.jpg',
  'File:Albert Bierstadt - Sunset on the Mountain (1859).jpg'
)
$records = @()
for ($i=0; $i -lt $titles.Count; $i+=8) {
  $batch = $titles[$i..([Math]::Min($i+7,$titles.Count-1))] -join '|'
  $url = 'https://commons.wikimedia.org/w/api.php?action=query&titles='+[uri]::EscapeDataString($batch)+'&prop=imageinfo&iiprop=url%7Csize%7Cextmetadata&format=json'
  $pages = (Invoke-RestMethod -Uri $url -Headers $headers).query.pages.PSObject.Properties.Value
  foreach ($page in $pages) {
    $info = $page.imageinfo[0]
    if (!$info) { continue }
    $license = $info.extmetadata.LicenseShortName.value
    if ($license -notmatch 'Public domain|CC0') { Write-Warning "Omitido $($page.title): $license"; continue }
    $name = [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData([Text.Encoding]::UTF8.GetBytes($page.title))).Substring(0,16).ToLower()+'.jpg'
    $file = Join-Path $cache $name
    if (!(Test-Path $file)) {
      for ($attempt=0; $attempt -lt 4; $attempt++) {
        try { Invoke-WebRequest -Uri $info.url -Headers $headers -OutFile $file; break }
        catch {
          if ($_.Exception.Response.StatusCode -ne 429 -or $attempt -eq 3) { throw }
          Write-Warning 'Wikimedia limitó las solicitudes. Esperando 90 segundos.'
          Start-Sleep -Seconds 90
        }
      }
      Start-Sleep -Seconds 8
    }
    $records += [PSCustomObject]@{title=$page.title;file=$name;url=($info.descriptionurl);license=$license}
    $records | Sort-Object title | ConvertTo-Json -Depth 4 | Set-Content -Encoding utf8 (Join-Path $cache 'sources.json')
  }
}
$records | Sort-Object title | ConvertTo-Json -Depth 4 | Set-Content -Encoding utf8 (Join-Path $cache 'sources.json')
Write-Output "Cached $($records.Count) public-domain plates in $cache"
