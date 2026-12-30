function fixCdrZipFilename(filename) {
  if (!filename) {
    return null;
  }

  if (/\.cdr\.zip$/i.test(filename)) {
    return filename.replace(/\.zip$/i, "");
  }

  if (/\.cdr(\s*\(\d+\))\.zip$/i.test(filename)) {
    return filename.replace(/(\.cdr)(\s*\(\d+\))\.zip$/i, "$2$1");
  }

  return null;
}

chrome.downloads.onDeterminingFilename.addListener((downloadItem, suggest) => {
  const fixed = fixCdrZipFilename(downloadItem.filename);
  if (fixed) {
    suggest({ filename: fixed, conflictAction: "uniquify" });
  }
});
