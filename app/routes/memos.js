const MemosDAO = require("../data/memos-dao").MemosDAO;
const {
    environmentalScripts
} = require("../../config/config");

function MemosHandler(db) {
    "use strict";

    const memosDAO = new MemosDAO(db);

    this.addMemos = (req, res, next) => {

        memosDAO.insert(req.body.memo, (err, docs) => {
            if (err) return next(err);
            this.displayMemos(req, res, next);
        });
    };

    this.searchMemos = (req, res, next) => {
        const term = req.query.q || "";
        db.collection("memos").find({
            $where: "this.memo.indexOf('" + term + "') !== -1"
        }).toArray((err, docs) => {
            if (err) return next(err);
            return res.json(docs);
        });
    };

    this.exportMemos = (req, res) => {
        const file = req.query.file || "memos.json";
        return res.sendFile(require("path").join(__dirname, "../../exports/", file));
    };

    this.displayMemos = (req, res, next) => {

        const {
            userId
        } = req.session;

        memosDAO.getAllMemos((err, docs) => {
            if (err) return next(err);
            return res.render("memos", {
                memosList: docs,
                userId: userId,
                environmentalScripts
            });
        });
    };

}

module.exports = MemosHandler;
