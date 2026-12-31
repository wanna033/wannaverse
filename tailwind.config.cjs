module.exports = {
  content: ['./index.html', './cloud.js', './catalog-v5.js', './original-books.js'],
  darkMode: 'class',
  theme: { extend: {
    fontFamily: { sans: ['Inter','system-ui','sans-serif'], serif: ['Lora','Georgia','serif'] },
    colors: { wanna: { bg:'#0B1120', card:'#131C31', surface:'#1E293B', green:'#10B981', greenDark:'#059669', gold:'#F59E0B', goldDark:'#D97706', indigo:'#6366F1' } }
  } }
};
