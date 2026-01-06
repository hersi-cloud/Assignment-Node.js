const pool = require("../db");

// CREATE
exports.createStudent = async (req, res) => {
  try {
    const { full_name, email, age, course } = req.body;

    const result = await pool.query(
      "INSERT INTO students (full_name, email, age, course) VALUES ($1,$2,$3,$4) RETURNING *",
      [full_name, email, age, course]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ ALL
exports.getAllStudents = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM students ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ ONE
exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "SELECT * FROM students WHERE id=$1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, email, age, course } = req.body;

    const result = await pool.query(
      `UPDATE students
       SET full_name=$1, email=$2, age=$3, course=$4
       WHERE id=$5 RETURNING *`,
      [full_name, email, age, course, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM students WHERE id=$1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
