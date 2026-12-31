# Fetch only explicitly identified public-domain artworks from Wikimedia Commons.
# Stop on rate limiting. The local source manifest records attribution.
$ErrorActionPreference='Stop'
$cache=Join-Path $env:TEMP 'wannaverse-museum-art'
New-Item -ItemType Directory -Path $cache -Force | Out-Null
$headers=@{'User-Agent'='WannaVerseArt/1.0 (educational project)'}
$titles=@(
  'The Starry Night.jpg',
  'Redoute - Rosa gallica flore giganteo.jpg',
  'Redoute - Rosa gallica purpuro-violacea magna.jpg',
  'Georg Eduard Otto Saal - Boslandschap bij maanlicht - SK-A-1827 - Rijksmuseum.jpg',
  'Caspar David Friedrich - Waldinneres bei Mondschein.jpg',
  'Jan van der Heyden - Library Interior with Still Life.jpg',
  'The Great Wave at Kanagawa.jpg',
  'Bruno Liljefors - Fox in autumn landscape 1917.jpg',
  'AlbertBierstadt-Sunrise in the Sierras 1872.jpg',
  'Mountainous Landscape by Moonlight 1871 Albert Bierstadt.jpg',
  'Albert de Marees - Coast at Night with Lighthouse.jpg',
  'Albert Bierstadt - Sunset on the Mountain (1859).jpg'
) | ForEach-Object { 'File:' + $_ }
$records=@()
for ($i=0;$i -lt $titles.Count;$i+=4) {
  $batch=$titles[$i..([Math]::Min($i+3,$titles.Count-1))] -join '|'
  $uri='https://commons.wikimedia.org/w/api.php?action=query&titles='+[uri]::EscapeDataString($batch)+'&prop=imageinfo&iiprop=url%7Cextmetadata&format=json'
  $pages=(Invoke-RestMethod -Uri $uri -Headers $headers).query.pages.PSObject.Properties.Value
  foreach ($page in $pages) {
    $info=$page.imageinfo[0]
    if (!$info -or $info.extmetadata.LicenseShortName.value -notmatch 'Public domain|CC0') { continue }
    $name=[Convert]::ToHexString([Security.Cryptography.SHA256]::HashData([Text.Encoding]::UTF8.GetBytes($page.title))).Substring(0,16).ToLower()+'.jpg'
    $file=Join-Path $cache $name
    if (!(Test-Path $file)) {
      try { Invoke-WebRequest -Uri $info.url -Headers $headers -OutFile $file }
      catch { Write-Warning "Descarga detenida para respetar el límite de Wikimedia: $($page.title)"; exit 1 }
      Start-Sleep -Seconds 5
    }
    $records += [PSCustomObject]@{title=$page.title;file=$name;url=$info.descriptionurl;license=$info.extmetadata.LicenseShortName.value}
    $records | ConvertTo-Json -Depth 4 | Set-Content -Encoding utf8 (Join-Path $cache 'sources.json')
  }
}
Write-Output "Obras verificadas: $($records.Count)"
