const User = require('../models/User');
const multer = require('multer');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/images/profile_pics/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

exports.showCreateProfile = (req, res) => {
    res.render('create-profile');
};

exports.createProfile = async (req, res) => {
    const { name, email } = req.body;
    const profilePic = req.file ? req.file.filename : null;

    const user = await User.create({ name, email, profilePic });
    res.redirect(`/profile/${user.id}`);
};

exports.showProfile = async (req, res) => {
    const user = await User.findOne({ where: { id: req.params.id } });
    res.render('profile', { user });
};

exports.editProfile = async (req, res) => {
    const user = await User.findOne({ where: { id: req.params.id } });
    res.render('edit-profile', { user });
};

exports.updateProfile = async (req, res) => {
    const { name, email } = req.body;
    const profilePic = req.file ? req.file.filename : null;

    await User.update({ name, email, profilePic }, { where: { id: req.params.id } });
    res.redirect(`/profile/${req.params.id}`);
};

exports.upload = upload.single('profilePic');