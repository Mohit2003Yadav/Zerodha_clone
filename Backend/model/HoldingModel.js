const { model } = require("mongoose");

const { HoldingsSchema } = require("../Schema/HoldingSchema");

const HoldingsModel = model("holding", HoldingsSchema);

module.exports = { HoldingsModel };