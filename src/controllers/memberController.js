const { Biodata, UserStage, Stage, TaskSubmission, Task, User } = require('../models');

exports.getProfile = async (req, res) => {
  try {
    const biodata = await Biodata.findOne({ where: { user_id: req.user.id } });
    const stages = await UserStage.findAll({ 
      where: { user_id: req.user.id },
      include: [Stage],
      order: [['createdAt', 'DESC']]
    });
    res.json({ biodata, stages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { full_name, nim, phone_number, address } = req.body;
    await Biodata.update(
      { full_name, nim, phone_number, address },
      { where: { user_id: req.user.id } }
    );
    res.json({ message: 'Profil berhasil diperbarui' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const userStages = await UserStage.findAll({ where: { user_id: req.user.id } });
    const stageIds = userStages.map(us => us.stage_id);

    const tasks = await Task.findAll({ 
      where: { stage_id: stageIds },
      include: [Stage],
      order: [['order_num', 'ASC']]
    });
    const submissions = await TaskSubmission.findAll({ where: { user_id: req.user.id } });
    res.json({ tasks, submissions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.uploadTask = async (req, res) => {
  try {
    const { task_id } = req.body;
    if (!req.file) {
      return res.status(400).json({ message: 'File tugas wajib diunggah' });
    }
    const file_url = `/uploads/${req.file.filename}`;
    
    const existing = await TaskSubmission.findOne({ where: { task_id, user_id: req.user.id } });
    if (existing) {
      await existing.update({ file_url, status: 'PENDING', admin_notes: null });
    } else {
      await TaskSubmission.create({
        task_id,
        user_id: req.user.id,
        file_url,
        status: 'PENDING'
      });
    }
    res.status(201).json({ message: 'Tugas berhasil diunggah' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};
