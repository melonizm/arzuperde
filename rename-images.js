const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src', 'data', 'products', 'perdeler');
const dstDir = path.join(__dirname, 'public', 'images', 'perdeler');

// Clean destination
if (fs.existsSync(dstDir)) {
    fs.readdirSync(dstDir).forEach(f => fs.unlinkSync(path.join(dstDir, f)));
} else {
    fs.mkdirSync(dstDir, { recursive: true });
}

function toAscii(str) {
    const map = {
        'ş': 's', 'Ş': 'S', 'ç': 'c', 'Ç': 'C', 'ğ': 'g', 'Ğ': 'G',
        'ü': 'u', 'Ü': 'U', 'ö': 'o', 'Ö': 'O', 'ı': 'i', 'İ': 'I',
    };
    let result = '';
    for (const ch of str) {
        result += map[ch] || ch;
    }
    return result
        .toLowerCase()
        .replace(/ - /g, '-')
        .replace(/ /g, '-');
}

const mapping = {};
const files = fs.readdirSync(srcDir);

files.forEach(f => {
    const newName = toAscii(f);
    const src = path.join(srcDir, f);
    const dst = path.join(dstDir, newName);
    fs.copyFileSync(src, dst);
    mapping[f] = newName;
    console.log(f + ' -> ' + newName);
});

console.log('\nDone! Files in destination:');
fs.readdirSync(dstDir).forEach(f => console.log('  ' + f));

// Output mapping as JSON for reference
fs.writeFileSync(path.join(__dirname, 'image-mapping.json'), JSON.stringify(mapping, null, 2), 'utf8');
console.log('\nMapping saved to image-mapping.json');
