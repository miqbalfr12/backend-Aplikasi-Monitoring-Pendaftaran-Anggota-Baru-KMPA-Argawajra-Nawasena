const { User, Biodata, UserStage, Stage, TaskSubmission, Task } = require('../models');

exports.getAllMembers = async (req, res) => {
  try {
    const members = await User.findAll({
      where: { role: 'CALON_ANGGOTA' },
      include: [Biodata, { model: UserStage, include: [Stage] }],
      attributes: { exclude: ['password_hash'] }
    });
    res.json(members);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.updateMemberStage = async (req, res) => {
  try {
    const { user_id, stage_id, status, notes } = req.body;
    const existing = await UserStage.findOne({ where: { user_id, stage_id } });
    
    if (existing) {
      await existing.update({ status, notes });
      res.json({ message: 'Tahapan anggota berhasil diupdate' });
    } else {
      await UserStage.create({ user_id, stage_id, status, notes });
      res.status(201).json({ message: 'Tahapan anggota berhasil ditambahkan' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.getTaskSubmissions = async (req, res) => {
  try {
    const submissions = await TaskSubmission.findAll({
      include: [Task, { model: User, include: [Biodata], attributes: { exclude: ['password_hash'] } }]
    });
    res.json(submissions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.validateTask = async (req, res) => {
  try {
    const { submission_id } = req.params;
    const { status, admin_notes } = req.body;
    await TaskSubmission.update(
      { status, admin_notes, validated_at: new Date() },
      { where: { id: submission_id } }
    );
    res.json({ message: 'Validasi tugas berhasil disimpan' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { stage_id, title, description } = req.body;
    if (!stage_id || !title) {
      return res.status(400).json({ message: 'stage_id dan title wajib diisi' });
    }
    
    let attachment_url = null;
    if (req.file) {
      attachment_url = `/uploads/${req.file.filename}`;
    }

    const newTask = await Task.create({ stage_id, title, description, attachment_url });
    res.status(201).json({ message: 'Tugas berhasil dibuat', task: newTask });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.findAll({ 
      include: [Stage],
      order: [['order_num', 'ASC']]
    });
    res.json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.getStages = async (req, res) => {
  try {
    const stages = await Stage.findAll({ order: [['order_num', 'ASC']] });
    res.json(stages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.createStage = async (req, res) => {
  try {
    const { name, order_num, description } = req.body;
    const newStage = await Stage.create({ name, order_num, description });
    res.status(201).json({ message: 'Tahapan berhasil dibuat', stage: newStage });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.updateStage = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, order_num, description } = req.body;
    await Stage.update({ name, order_num, description }, { where: { id } });
    res.json({ message: 'Tahapan berhasil diupdate' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { stage_id, title, description } = req.body;
    
    const task = await Task.findByPk(id);
    if (!task) return res.status(404).json({ message: 'Tugas tidak ditemukan' });

    let attachment_url = task.attachment_url;
    if (req.file) {
      attachment_url = `/uploads/${req.file.filename}`;
    }

    await task.update({ stage_id, title, description, attachment_url });
    res.json({ message: 'Tugas berhasil diupdate' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByPk(id);
    if (!task) return res.status(404).json({ message: 'Tugas tidak ditemukan' });
    await task.destroy();
    res.json({ message: 'Tugas berhasil dihapus' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.deleteStage = async (req, res) => {
  try {
    const { id } = req.params;
    const stage = await Stage.findByPk(id);
    if (!stage) return res.status(404).json({ message: 'Tahapan tidak ditemukan' });
    await stage.destroy();
    res.json({ message: 'Tahapan berhasil dihapus' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
};

exports.reorderTasks = async (req, res) => {
  try {
    const { items } = req.body;
    if (!items || !Array.isArray(items)) {
      return res.status(400).json({ error: 'Data items tidak valid' });
    }
    for (const item of items) {
      await Task.update({ order_num: item.order_num }, { where: { id: item.id } });
    }
    res.json({ message: 'Urutan tugas berhasil diperbarui' });
  } catch (error) {
    console.error('Error reordering tasks:', error);
    res.status(500).json({ error: 'Terjadi kesalahan pada server' });
  }
};

exports.reorderStages = async (req, res) => {
  try {
    const { items } = req.body;
    if (!items || !Array.isArray(items)) {
      return res.status(400).json({ error: 'Data items tidak valid' });
    }
    for (const item of items) {
      await Stage.update({ order_num: item.order_num }, { where: { id: item.id } });
    }
    res.json({ message: 'Urutan tahapan berhasil diperbarui' });
  } catch (error) {
    console.error('Error reordering stages:', error);
    res.status(500).json({ error: 'Terjadi kesalahan pada server' });
  }
};
