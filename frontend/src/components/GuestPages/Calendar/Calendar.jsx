import React, { useState, useMemo, useEffect } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import "./Calendar.css";

function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function addMonths(date, count) {
  return new Date(date.getFullYear(), date.getMonth() + count, 1);
}

function getMonthCells(year, month) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const daysInMonth = last.getDate();

  // Monday as first day
  const firstWeekday = (first.getDay() + 6) % 7;

  const cells = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(new Date(year, month, d));
  }
  return cells;
}

function formatDisplay(date) {
  if (!date) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isSameDay(a, b) {
  if (!a || !b) return false;
  return startOfDay(a).getTime() === startOfDay(b).getTime();
}

const dateKey = (date) => startOfDay(date).toISOString().slice(0, 10);

const buildDisabledSet = (dates) =>
  new Set(dates.filter(Boolean).map((d) => dateKey(d)));

export default function CalendarModal({
  isOpen,
  onClose,
  checkIn,
  checkOut,
  onChangeDates,
  unavailableDates = [],
}) {
  // local state for the selection while the modal is open
  const [startDate, setStartDate] = useState(checkIn || null);
  const [endDate, setEndDate] = useState(checkOut || null);
  const [visibleMonth, setVisibleMonth] = useState(checkIn || new Date());

  const [isNarrow, setIsNarrow] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 900 : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsNarrow(window.innerWidth <= 900);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nights = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const diff = startOfDay(endDate) - startOfDay(startDate);
    return Math.max(0, diff / (1000 * 60 * 60 * 24));
  }, [startDate, endDate]);

  const disabledSet = React.useMemo(
    () => buildDisabledSet(unavailableDates),
    [unavailableDates]
  );

  if (!isOpen) return null;

  const today = startOfDay(new Date());

  const isPast = (date) => startOfDay(date) < today;

  const isDisabled = (date) => isPast(date) || disabledSet.has(dateKey(date));

  const hasDisabledBetween = (start, end) => {
    if (!start || !end) return false;
    let cursor = startOfDay(start);
    const endDay = startOfDay(end);

    // walk forward one day at a time
    while (cursor < endDay) {
      cursor = new Date(
        cursor.getFullYear(),
        cursor.getMonth(),
        cursor.getDate() + 1
      );
      if (cursor >= endDay) break;
      if (isDisabled(cursor)) return true;
    }
    return false;
  };

  const handleDayClick = (date) => {
    const day = startOfDay(date);

    // can't select disabled dates
    if (isDisabled(day)) return;

    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
      onChangeDates?.(day, null);
    } else if (startDate && !endDate) {
      const start = startOfDay(startDate);

      if (day <= start) {
        setStartDate(day);
        setEndDate(null);
        onChangeDates?.(day, null);
        return;
      } else {
        // don't allow ranges that pass through disabled days
        if (hasDisabledBetween(start, day)) {
          // just restart the range at this new day
          setStartDate(day);
          setEndDate(null);
          onChangeDates?.(day, null);
          return;
        }
        setEndDate(day);
        onChangeDates?.(start, day);
      }
    }
  };

  const handleClearDates = () => {
    setStartDate(null);
    setEndDate(null);
    onChangeDates?.(null, null);
  };

  const handleClearCheckIn = () => {
    setStartDate(null);
    setEndDate(null);
    onChangeDates?.(null, null);
  };

  const handleClearCheckOut = () => {
    setEndDate(null);
    onChangeDates?.(startDate, null);
  };

  const titleText =
    nights > 0 ? `${nights} night${nights > 1 ? "s" : ""}` : "Select dates";

  const subtitleText =
    startDate && endDate
      ? `${formatDisplay(startDate)} – ${formatDisplay(endDate)}`
      : "For exact pricing";

  const weekDays = ["Mo", "Tu", "We", "Th", "Fr", "Sat", "Su"];
  const leftMonth = visibleMonth;
  const rightMonth = addMonths(visibleMonth, 1);
  const showTwoMonths = !isNarrow;

  const inRange = (date) => {
    if (!startDate || !endDate) return false;
    const d = startOfDay(date);
    return d > startOfDay(startDate) && d < startOfDay(endDate);
  };

  const renderMonth = (monthDate) => {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const label = monthDate.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    const cells = getMonthCells(year, month);

    return (
      <div className="calendarMonth">
        <div className="calendarMonthHeader">{label}</div>

        <div className="calendarWeekHeader">
          {weekDays.map((d) => (
            <span key={d} className="calendarWeekDay">
              {d}
            </span>
          ))}
        </div>

        <div className="calendarGrid">
          {cells.map((date, i) => {
            if (!date) {
              return <div key={i} className="calendarCell empty" />;
            }

            const disabled = isDisabled(date);
            const selectedEdge =
              isSameDay(date, startDate) || isSameDay(date, endDate);
            const inRangeDay = inRange(date);

            const classes = [
              "calendarCell",
              "dayCell",
              disabled && "disabledDay",
              selectedEdge && "selectedEdge",
              inRangeDay && "inRange",
              isSameDay(date, startDate) && "start",
              isSameDay(date, endDate) && "end",
            ].filter(Boolean);

            return (
              <button
                key={i}
                type="button"
                className={classes.join(" ")}
                onClick={() => !disabled && handleDayClick(date)}
                disabled={disabled}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="calendarModalBackdrop" onClick={onClose}>
      <div className="calendarModal" onClick={(e) => e.stopPropagation()}>
        {/* HEADER */}
        <div className="calendarHeader">
          <div className="calendarHeaderLeft">
            <div className="calendarTitle">{titleText}</div>
            <div className="calendarSubtitle">{subtitleText}</div>
          </div>

          <div className="calendarHeaderRight">
            <div className="calendarInputPill">
              <div className="calendarInputLabel">CHECK-IN</div>
              <div className="calendarInputValue">
                {startDate ? formatDisplay(startDate) : "Add date"}
              </div>
              {startDate && (
                <button
                  type="button"
                  className="calendarClearButton"
                  onClick={handleClearCheckIn}
                >
                  <FaTimes />
                </button>
              )}
            </div>

            <div className="calendarInputPill">
              <div className="calendarInputLabel">CHECK-OUT</div>
              <div className="calendarInputValue">
                {endDate ? formatDisplay(endDate) : "Add date"}
              </div>
              {endDate && (
                <button
                  type="button"
                  className="calendarClearButton"
                  onClick={handleClearCheckOut}
                >
                  <FaTimes />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* MONTHS */}
        <div className="calendarBody">
          <button
            type="button"
            className="calendarNavButton left"
            onClick={() => setVisibleMonth((prev) => addMonths(prev, -1))}
          >
            <FaChevronLeft />
          </button>

          {renderMonth(leftMonth)}
          {showTwoMonths && renderMonth(rightMonth)}

          <button
            type="button"
            className="calendarNavButton right"
            onClick={() => setVisibleMonth((prev) => addMonths(prev, 1))}
          >
            <FaChevronRight />
          </button>
        </div>


        {/* FOOTER */}
        <div className="calendarFooter">
          <button
            type="button"
            className="calendarSecondaryButton"
            onClick={handleClearDates}
          >
            Clear Dates
          </button>
          <button
            type="button"
            className="calendarPrimaryButton"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
