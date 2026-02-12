import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const filePath = path.join(__dirname, '../../downloads/Cravify.zip');

router.get('/download-zip', (req, res) => {
  
  if (fs.existsSync(filePath)) {
    const fileStream = fs.createReadStream(filePath);
    
    
    res.setHeader('Content-Disposition', 'attachment; filename=Cravify.zip');
    res.setHeader('Content-Type', 'application/zip');

    
    fileStream.pipe(res);

    
    fileStream.on('error', (err) => {
      console.error('File streaming error:', err);
      res.status(500).send('Error streaming file.');
    });

    
    req.on('close', () => {
      console.log('Download canceled or completed');
      fileStream.destroy(); 
    });
  } else {
    console.error('File not found:', filePath);
    res.status(404).send('File not found.');
  }
});

export default router;
