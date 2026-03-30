import { connectDB } from "../lib/db.js";

// create/add a report
export const submitReport = async (req, res) => {
  try {
    const reporter_id = req.user.user_id;
    const { reported_id, type, category, reportText } = req.body;

    if (!reported_id) {
      return res.status(400).json({ error: "Missing reported user ID" });
    }

    if (!reportText) {
      return res.status(400).json({ error: "Missing report text" });
    }

    const connection = await connectDB.getConnection();

    await connection.execute(
      `
      INSERT INTO reports 
        (reporter_id, reported_id, type, category, reportText)
      VALUES (?, ?, ?, ?, ?)
      `,
      [reporter_id, reported_id, type, category, reportText]
    );

    connection.release();

    return res.status(201).json({ message: "Report submitted successfully" });
  } catch (error) {
    console.error("Error submitting report:", error);
    return res.status(500).json({ error: "Failed to submit report" });
  }
};

// delete a report (delist)
export const delistReport = async (req, res) => {
  try {
    const { ticketNo } = req.body;

    if (!ticketNo) {
      return res.status(400).json({ error: "Missing ticketNo" });
    }

    const connection = await connectDB.getConnection();

    await connection.execute(`DELETE FROM reports WHERE ticketNo = ?`, [
      ticketNo,
    ]);

    connection.release();

    return res.json({ message: "Delisted report successfully" });
  } catch (error) {
    console.error("Error in delistReport:", error);
    return res.status(500).json({ error: "Failed to delist report" });
  }
};

// get all reports for admin
export const getReportsForAdmin = async (req, res) => {
  try {
    const [rows] = await connectDB.query(
      `
        SELECT 
          r.ticketNo,
          r.reporter_id,
          r.reported_id,
          r.category,
          r.reportText,
          r.reportStatus,
          r.reportedOn,
          uGuest.first_name AS guestFirstName,
          uGuest.last_name  AS guestLastName,
          uHost.first_name  AS hostFirstName,
          uHost.last_name   AS hostLastName,
          uGuest.avatar AS guestAvatarUrl,
          uHost.avatar AS hostAvatarUrl
        FROM reports r
        LEFT JOIN users uGuest ON r.reporter_id = uGuest.user_id
        LEFT JOIN users uHost  ON r.reported_id = uHost.user_id
        ORDER BY r.reportedOn DESC, r.ticketNo DESC;
    `
    );

    return res.json(rows);
  } catch (error) {
    console.error("Error fetching reports for admin:", error);
    return res.status(500).json({ error: "Failed to fetch reports" });
  }
};

// get a particular report by id
export const getReportById = async (req, res) => {
  try {
    const { ticketNo } = req.params;

    if (!ticketNo) {
      return res.status(400).json({ error: "Missing ticketNo" });
    }

    const [rows] = await connectDB.query(
      `
      SELECT 
        ticketNo,
        reporter_id,
        reported_id,
        category,
        reportText,
        reportStatus,
        reportedOn
      FROM reports
      WHERE ticketNo = ?
      `,
      [ticketNo]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Report not found" });
    }

    return res.json(rows[0]);
  } catch (error) {
    console.error("Error fetching report by id:", error);
    return res.status(500).json({ error: "Failed to fetch report" });
  }
};

// update a report's status
export const updateReportStatus = async (req, res) => {
  try {
    const { ticketNo, reportStatus } = req.body;

    if (!ticketNo || !reportStatus) {
      return res
        .status(400)
        .json({ error: "Missing ticketNo or reportStatus" });
    }

    const allowedStatuses = ["Pending", "In Progress", "Resolved"];
    if (!allowedStatuses.includes(reportStatus)) {
      return res.status(400).json({ error: "Invalid report status" });
    }

    const connection = await connectDB.getConnection();

    const [result] = await connection.execute(
      `UPDATE reports SET reportStatus = ? WHERE ticketNo = ?`,
      [reportStatus, ticketNo]
    );

    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Report not found" });
    }

    return res.json({
      message: "Report status updated successfully",
      ticketNo,
      reportStatus,
    });
  } catch (error) {
    console.error("Error updating report status:", error);
    return res.status(500).json({ error: "Failed to update report status" });
  }
};
