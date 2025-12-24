import React from "react";
import { useState } from "react";
import { watchlist } from "../Data/Data";
import { Tooltip, Grow } from "@mui/material";
import { BarChartOutlined, KeyboardArrowDown, KeyboardArrowUp, MoreHoriz } from "@mui/icons-material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const WatchList = () => {
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg: infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> {watchlist.length} / 50</span>
      </div>

      <ul className="list">
        {watchlist.map((stock, index) => {
          return <WatchListItem stock={stock} key={index} />;
        })}
      </ul>
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [showWatchListAction, setShowWatchListAction] = useState(false);

  const handleMouseEnter = () => {
    setShowWatchListAction(true);
  };

  const handleMouseLeave = () => {
    setShowWatchListAction(false);
  };

  return (
    <li
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="watchlist-item"
    >
      <div className="item">
        <p className={stock.isDown ? "down  " : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="downIcon" />
          ) : (
            <KeyboardArrowUp className="upIcon" />
          )}

          <span className="price">{stock.price}</span>
        </div>
      </div>
      {showWatchListAction && <WatchListAction uid={stock.name} />}
    </li>
  );
};

const WatchListAction = ({ uid }) => {
  return (
    <span className="actions">
      <span>
        <Tooltip title="buy (B)" placement="top" arrowTransitionComponent={Grow}>
          <button className=" action" >Buy</button>
        </Tooltip>

         <Tooltip title="sell (S)" placement="top" arrowTransitionComponent={Grow}>
          <button className=" action">Sell</button>
        </Tooltip>

             <Tooltip title="Analytics" placement="top" arrowTransitionComponent={Grow}>
          <button className="action"><BarChartOutlined className="icon"/>
          </button>
          
        </Tooltip>

         <Tooltip title="More" placement="top" arrowTransitionComponent={Grow}>
          <button className="action"><MoreHoriz className="icon" /></button>
        </Tooltip>
      </span>
    </span>
  );
};
