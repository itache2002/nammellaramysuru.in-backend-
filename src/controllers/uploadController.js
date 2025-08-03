const upload = require('../middleware/uploadMiddleware');

exports.uploadImage = (req, res) => {
  upload(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err });
    }
    if (req.file == undefined) {
      return res.status(400).json({ message: 'Error: No file selected!' });
    }
    res.status(200).json({
      message: 'File uploaded successfully!',
      filePath: `/images/${req.file.filename}`
    });
  });
};