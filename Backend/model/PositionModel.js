const { model } = require("mongoose");

const { PositionSchema } = require("../Schema/PositionSchema");

const PositionsModel = model("position", PositionSchema);

module.exports = { PositionsModel };