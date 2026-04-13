const blob = new Blob(['some text'], { type: 'text/plain' }); const url = URL.createObjectURL(blob); downloadFromUrl(url, 'download.txt');
