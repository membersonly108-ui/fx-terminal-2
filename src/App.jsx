import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./App.css";

const initialInstruments = [
  { symbol: "XAUUSD", name: "Gold vs US Dollar", price: 4215.80, change: 0.85, category: "Metals" },
  { symbol: "EURUSD", name: "Euro vs US Dollar", price: 1.16420, change: 0.12, category: "Forex" },
  { symbol: "GBPUSD", name: "British Pound vs US Dollar", price: 1.33250, change: -0.24, category: "Forex" },
  { symbol: "USDJPY", name: "US Dollar vs Japanese Yen", price: 154.820, change: 0.31, category: "Forex" },
  { symbol: "BTCUSD", name: "Bitcoin vs US Dollar", price: 93450.00, change: 1.42, category: "Crypto" },
  { symbol: "US30", name: "Dow Jones Industrial Average", price: 47250.00, change: -0.18, category: "Indices" },
  { symbol: "USOIL", name: "Crude Oil", price: 63.85, change: 0.46, category: "Commodities" },
];

const initialBalance = 10000;

const tabs = [
  { id: "Quotes", label: "Quotes", icon: "quotes" },
  { id: "Chart", label: "Chart", icon: "chart" },
  { id: "Trade", label: "Trade", icon: "trade" },
  { id: "History", label: "History", icon: "history" },
  { id: "Settings", label: "Settings", icon: "settings" },
];

function Icon({ name, size = 22 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: name === "plus" ? 1.48 : 1.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const paths = {
    quotes: (
      <>
        <path d="M5 5h14M5 9h14M5 13h14M5 17h14" />
        <path d="M2.5 5h.01M2.5 9h.01M2.5 13h.01M2.5 17h.01" strokeWidth="3" />
      </>
    ),
    chart: (
      <>
        <path d="M7 3v18M5 7h4v10H5z" />
        <path d="M17 3v18M15 7h4v10h-4z" />
      </>
    ),
    trade: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="1.5" />
        <path d="m6 16 4-5 3 3 5-7" />
      </>
    ),
    history: (
      <>
        <path d="M3 11a9 9 0 1 1 2.2 6" />
        <path d="M3 4v7h7M12 7v5l4 3" />
      </>
    ),
    settings: (
      <>
        <path d="M12 2.8 14 4l2.3-.2 1.2 2 2.2.9v2.4l1.1 2-1.1 2v2.4l-2.2.9-1.2 2-2.3-.2-2 1.2-2-1.2-2.3.2-1.2-2-2.2-.9v-2.4l-1.1-2 1.1-2V6.7l2.2-.9 1.2-2 2.3.2z" />
        <circle cx="12" cy="11.9" r="3.2" />
      </>
    ),
    back: <path d="m15 18-6-6 6-6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 5 5" />
      </>
    ),
    close: <path d="m18 6-12 12M6 6l12 12" />,
    more: (
      <>
        <circle cx="5" cy="12" r="1" fill="currentColor" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <circle cx="19" cy="12" r="1" fill="currentColor" />
      </>
    ),
    edit: (
      <>
        <path d="m4 16.5-.8 4.3 4.3-.8L19 8.5 15.5 5 4 16.5Z" />
        <path d="m13.8 6.7 3.5 3.5" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),

    // Revised bank-card icon.
    wallet: (
      <>
        <rect
          x="2"
          y="5"
          width="20"
          height="14"
          rx="1.6"
          strokeWidth="2.07"
        />
        <path d="M2 9.2h20" strokeWidth="2.07" />
        <circle cx="6" cy="13.12" r="1.12" fill="currentColor" stroke="none" />
        <circle cx="10" cy="13.12" r="1.12" fill="currentColor" stroke="none" />
        <circle cx="14" cy="13.12" r="1.12" fill="currentColor" stroke="none" />
        <circle cx="18" cy="13.12" r="1.12" fill="currentColor" stroke="none" />
      </>
    ),

    historySort: (
      <>
        <path d="M7 3v18M4 6l3-3 3 3M4 18l3 3 3-3" />
        <path d="M14 6h7M14 11h7M14 16h7" />
      </>
    ),
  };

  return <svg {...common}>{paths[name] || null}</svg>;
}

function SettingsIcon({ type }) {
  const iconShapes = {
    account: (
      <>
        <circle cx="12" cy="8" r="4" fill="white" stroke="none" />
        <path d="M4 21c.5-4.2 3.5-6.5 8-6.5s7.5 2.3 8 6.5" fill="white" stroke="none" />
        <path d="M19 5v7M15.5 8.5h7" stroke="white" strokeWidth="2" />
      </>
    ),
    mailbox: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1.5" stroke="white" strokeWidth="1.8" />
        <path d="m4 7 8 6 8-6" stroke="white" strokeWidth="1.8" />
      </>
    ),
    news: (
      <>
        <path d="M5 4h14v16H5z" stroke="white" strokeWidth="1.8" />
        <path d="M8 8h8M8 11h8M8 14h5M8 17h8" stroke="white" strokeWidth="1.5" />
      </>
    ),
    calendar: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="1.5" stroke="white" strokeWidth="1.7" />
        <path d="M8 3v4M16 3v4M4 9h16M8 13l2 2 5-4" stroke="white" strokeWidth="1.7" />
      </>
    ),
    chat: (
      <>
        <path d="M4 5h16v12H10l-5 4v-4H4z" fill="white" stroke="none" />
        <path d="M8 10h8M8 13h5" stroke="#5484bd" strokeWidth="1.5" />
      </>
    ),
    community: (
      <>
        <circle cx="8" cy="8" r="3" fill="white" stroke="none" />
        <circle cx="16" cy="8" r="3" fill="white" stroke="none" />
        <path d="M2.5 19c.4-3 2.2-5 5.5-5s5.1 2 5.5 5M10.5 19c.4-3 2.2-5 5.5-5s5.1 2 5.5 5" stroke="white" strokeWidth="1.7" />
      </>
    ),
    telegram: (
      <>
        <path d="m3 11 17-7-4 17-5-6-4 3 1-6z" fill="white" stroke="none" />
        <path d="m8 12 8-5-5 8" stroke="#36a9df" strokeWidth="0.42" />
      </>
    ),
    otp: (
      <>
        <circle cx="12" cy="8" r="4" fill="white" stroke="none" />
        <path d="M9 11h6l1 10H8z" fill="white" stroke="none" />
      </>
    ),
    language: (
      <>
        <path d="M3 5h11M8.5 3v2M5 8c1 3 3 5 6 7M11 8c-1 3-3 5-6 7" stroke="white" strokeWidth="1.7" />
        <path d="M14 20l3.5-9 3.5 9M15.5 17h4" stroke="white" strokeWidth="1.7" />
      </>
    ),
    charts: (
      <>
        <path d="M6 4v16M4 8h4v8H4zM13 3v18M11 7h4v10h-4zM19 5v14M17 9h4v6h-4z" stroke="white" strokeWidth="1.7" />
      </>
    ),
    journal: (
      <>
        <path d="M5 5h14M5 9h14M5 13h14M5 17h14M5 21h14" stroke="white" strokeWidth="1.8" />
      </>
    ),
  };

  const colors = {
    account: "#48c94f",
    mailbox: "#55c2df",
    news: "#f0a52f",
    calendar: "#c9363c",
    chat: "#5687bd",
    community: "#2873b9",
    telegram: "#35a9df",
    otp: "#50ce72",
    language: "#35a9df",
    charts: "#2998d5",
    journal: "#b7c0c8",
  };

  return (
    <div className="settings-icon-tile" style={{ backgroundColor: colors[type] }}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {iconShapes[type]}
      </svg>
      {type === "community" && <span className="mql5-icon-text">MQL5</span>}
    </div>
  );
}

function getDecimals(symbol) {
  if (["EURUSD", "GBPUSD"].includes(symbol)) return 5;
  if (symbol === "USDJPY" || symbol === "USOIL") return 3;
  return 2;
}

function formatPrice(price, symbol) {
  return Number(price).toLocaleString("en-US", {
    minimumFractionDigits: getDecimals(symbol),
    maximumFractionDigits: getDecimals(symbol),
  });
}

function getVolatility(symbol) {
  return {
    XAUUSD: 0.42,
    EURUSD: 0.000045,
    GBPUSD: 0.000055,
    USDJPY: 0.018,
    BTCUSD: 12,
    US30: 4.5,
    USOIL: 0.045,
  }[symbol] || 0.01;
}

function getContractSize(symbol) {
  return {
    XAUUSD: 100,
    EURUSD: 100000,
    GBPUSD: 100000,
    USDJPY: 100000,
    BTCUSD: 1,
    US30: 1,
    USOIL: 1000,
  }[symbol] || 1;
}

function calculateProfit(position, currentPrice) {
  const direction = position.type === "BUY" ? 1 : -1;
  const difference = (currentPrice - position.openPrice) * direction;

  let profit =
    difference *
    getContractSize(position.symbol) *
    position.lots;

  if (position.symbol === "USDJPY") {
    profit /= currentPrice;
  }

  return profit;
}

function createInitialCandles(instrument) {
  const candles = [];
  const volatility = getVolatility(instrument.symbol);
  let price = instrument.price;

  for (let i = 0; i < 38; i++) {
    const movement = (Math.random() - 0.48) * volatility * 3;
    const open = price;
    const close = open + movement;
    const high = Math.max(open, close) + Math.random() * volatility;
    const low = Math.min(open, close) - Math.random() * volatility;

    candles.push({ open, close, high, low, timestamp: Date.now() - (37 - i) * 60000 });
    price = close;
  }

  return candles;
}

function formatHistoryDate(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value || "");
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${year}.${month}.${day} ${hours}:${minutes}:${seconds}`;
}

function loadSavedState() {
  try {
    const saved = window.localStorage.getItem("fx-terminal-demo-state-v1");
    if (!saved) return {};
    const parsed = JSON.parse(saved);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}
function App() {
  const savedState = loadSavedState();
  const [activeTab, setActiveTab] = useState("Quotes");
  const [selected, setSelected] = useState(() =>
    typeof savedState.selected === "string" &&
    initialInstruments.some((item) => item.symbol === savedState.selected)
      ? savedState.selected
      : "XAUUSD"
  );
  const [market, setMarket] = useState(() =>
    Array.isArray(savedState.market) && savedState.market.length
      ? savedState.market
      : initialInstruments
  );
  const [balance, setBalance] = useState(() =>
    Number.isFinite(savedState.balance) ? savedState.balance : initialBalance
  );
  const [positions, setPositions] = useState(() =>
    Array.isArray(savedState.positions) ? savedState.positions : []
  );
  const [history, setHistory] = useState(() =>
    Array.isArray(savedState.history) ? savedState.history : []
  );
  const [historyView, setHistoryView] = useState("Positions");
  const [lots, setLots] = useState(() =>
    typeof savedState.lots === "string" ? savedState.lots : "0.10"
  );
  const [orderSide, setOrderSide] = useState("BUY");
  const [showOrder, setShowOrder] = useState(false);
  const [showBalanceMenu, setShowBalanceMenu] = useState(false);
  const [showPositionMenu, setShowPositionMenu] = useState(false);
  const [timeframe, setTimeframe] = useState("M1");
  const [chartZoom, setChartZoom] = useState(1);
  const chartScaleDragRef = useRef(null);
  const [chartOffset, setChartOffset] = useState(0);
  const [chartPriceShift, setChartPriceShift] = useState(0);
  const chartPanRef = useRef(null);
  const chartPointersRef = useRef(new Map());
  const chartPinchRef = useRef(null);
  const [candleZoom, setCandleZoom] = useState(1);
  const [message, setMessage] = useState("");
  const [leverage, setLeverage] = useState(() =>
    typeof savedState.leverage === "string" ? savedState.leverage : "1:100"
  );
  const [search, setSearch] = useState("");
  const [showInstrumentActions, setShowInstrumentActions] = useState(false);
  const [goldFeed, setGoldFeed] = useState({
    status: "connecting",
    reference: null,
    priceAsOf: null,
    updatedAt: null,
    error: null,
  });

  const [candlesBySymbol, setCandlesBySymbol] = useState(() => {
    if (savedState.candlesBySymbol && typeof savedState.candlesBySymbol === "object") {
      const result = { ...savedState.candlesBySymbol };

      initialInstruments.forEach((instrument) => {
        if (!Array.isArray(result[instrument.symbol])) {
          result[instrument.symbol] =
            instrument.symbol === "XAUUSD" ? [] : createInitialCandles(instrument);
        }
      });

      return result;
    }

    const result = {};
    initialInstruments.forEach((instrument) => {
      result[instrument.symbol] =
        instrument.symbol === "XAUUSD" ? [] : createInitialCandles(instrument);
    });
    return result;
  });

  const marketRef = useRef(market);
  const tickRef = useRef(0);
  const messageTimer = useRef(null);
  const goldReferenceRef = useRef(null);
  const goldSessionStartRef = useRef(null);
  const simulatedGoldPriceRef = useRef(null);
  const goldInitializedRef = useRef(false);

  useEffect(() => {
    const snapshot = {
      version: 1,
      savedAt: Date.now(),
      market,
      balance,
      positions,
      history,
      candlesBySymbol,
      selected,
      lots,
      leverage,
    };

    const save = () => {
      try {
        window.localStorage.setItem(
          "fx-terminal-demo-state-v1",
          JSON.stringify(snapshot)
        );
      } catch (error) {
        console.error("Could not save demo terminal state:", error);
      }
    };

    const timer = window.setTimeout(save, 200);
    window.addEventListener("pagehide", save);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pagehide", save);
    };
  }, [
    market,
    balance,
    positions,
    history,
    candlesBySymbol,
    selected,
    lots,
    leverage,
  ]);

  const selectedInstrument =
    market.find((instrument) => instrument.symbol === selected) || market[0];

  // Keep non-gold instruments on their existing demo-price engine.
  useEffect(() => {
    const interval = window.setInterval(() => {
      tickRef.current += 1;

      setMarket((previous) => {
        const updated = previous.map((instrument, index) => {
          if (instrument.symbol === "XAUUSD") return instrument;

          const volatility = getVolatility(instrument.symbol);
          const wave =
            Math.sin(tickRef.current * 0.7 + index * 2) * 0.55 +
            Math.cos(tickRef.current * 0.31 + index) * 0.45;
          const movement = wave * volatility * 0.22;

          return {
            ...instrument,
            price: Math.max(0.00001, instrument.price + movement),
            change:
              ((instrument.price + movement - initialInstruments[index].price) /
                initialInstruments[index].price) * 100,
          };
        });

        marketRef.current = updated;
        return updated;
      });

      setCandlesBySymbol((previous) => {
        const next = { ...previous };

        marketRef.current.forEach((instrument) => {
          if (instrument.symbol === "XAUUSD") return;

          const candles = [...(next[instrument.symbol] || [])];
          const currentPrice = instrument.price;

          if (tickRef.current % 12 === 0 || candles.length === 0) {
            const open = candles.length
              ? candles[candles.length - 1].close
              : currentPrice;

            candles.push({
              open,
              close: currentPrice,
              high: Math.max(open, currentPrice),
              low: Math.min(open, currentPrice),
              timestamp: Date.now(),
            });
          } else {
            const last = { ...candles[candles.length - 1] };
            last.close = currentPrice;
            last.high = Math.max(last.high, currentPrice);
            last.low = Math.min(last.low, currentPrice);
            candles[candles.length - 1] = last;
          }

          next[instrument.symbol] = candles;
        });

        return next;
      });

      setPositions((previous) =>
        previous.map((position) => {
          const current = marketRef.current.find(
            (instrument) => instrument.symbol === position.symbol
          );
          const currentPrice = current?.price ?? position.currentPrice;

          return {
            ...position,
            currentPrice,
            profit: calculateProfit(position, currentPrice),
          };
        })
      );
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  // Retrieve the XAUS gold reference immediately and every 60 seconds.
  useEffect(() => {
    let active = true;

    const fetchGoldReference = async () => {
      try {
        const response = await fetch("/api/gold", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Gold reference request failed");
        }

        const data = await response.json();
        const reference = Number(data.spot_usd_oz);

        if (!Number.isFinite(reference) || reference <= 0) {
          throw new Error("Invalid gold reference price");
        }

        if (
          data.stale === true ||
          (data.data_state?.status &&
            data.data_state.status !== "fresh")
        ) {
          if (active) {
            setGoldFeed((previous) => ({
              ...previous,
              status: "stale",
              error: "XAUS reported a stale reference price",
            }));
          }
          return;
        }

        if (!active) return;

        goldReferenceRef.current = reference;

        setGoldFeed({
          status: "connected",
          reference,
          priceAsOf: data.price_as_of ?? null,
          updatedAt: data.updated_at ?? null,
          error: null,
        });

        if (!goldInitializedRef.current) {
          goldInitializedRef.current = true;
          goldSessionStartRef.current = reference;
          simulatedGoldPriceRef.current = reference;

          const updated = marketRef.current.map((instrument) =>
            instrument.symbol === "XAUUSD"
              ? { ...instrument, price: reference, change: 0 }
              : instrument
          );

          marketRef.current = updated;
          setMarket(updated);

          setCandlesBySymbol((previous) => {
            if (Array.isArray(previous.XAUUSD) && previous.XAUUSD.length > 0) {
              return previous;
            }

            return {
              ...previous,
              XAUUSD: [{
                open: reference,
                close: reference,
                high: reference,
                low: reference,
                timestamp: Date.now(),
              }],
            };
          });
        }
      } catch (error) {
        if (!active) return;

        setGoldFeed((previous) => ({
          ...previous,
          status: previous.reference ? "stale" : "error",
          error: error.message || "Gold reference unavailable",
        }));
      }
    };

    fetchGoldReference();
    const interval = window.setInterval(fetchGoldReference, 60000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  // These are simulated micro-updates, not genuine broker ticks.
  useEffect(() => {
    let active = true;
    let windowTimer = null;
    let scheduledTimers = [];

    const updateGoldTick = () => {
      const anchor = goldReferenceRef.current;
      if (!anchor || !goldInitializedRef.current) return;

      const current = simulatedGoldPriceRef.current ?? anchor;
      const reversion = (anchor - current) * 0.12;
      const noise = (Math.random() - 0.5) * 0.06;
      const deviationLimit = 0.35;

      const nextPrice = Math.max(
        anchor - deviationLimit,
        Math.min(anchor + deviationLimit, current + reversion + noise)
      );

      simulatedGoldPriceRef.current = nextPrice;
      tickRef.current += 1;

      const sessionStart = goldSessionStartRef.current ?? anchor;
      const change = ((nextPrice - sessionStart) / sessionStart) * 100;

      const updated = marketRef.current.map((instrument) =>
        instrument.symbol === "XAUUSD"
          ? { ...instrument, price: nextPrice, change }
          : instrument
      );

      marketRef.current = updated;
      setMarket(updated);

      setCandlesBySymbol((previous) => {
        const candles = [...(previous.XAUUSD || [])];

        if (candles.length === 0) {
          candles.push({
            open: nextPrice,
            close: nextPrice,
            high: nextPrice,
            low: nextPrice,
            timestamp: Date.now(),
          });
        } else if (tickRef.current % 12 === 0) {
          const open = candles[candles.length - 1].close;
          candles.push({
              open,
              close: nextPrice,
              high: Math.max(open, nextPrice),
              low: Math.min(open, nextPrice),
              timestamp: Date.now(),
            });
        } else {
          const last = { ...candles[candles.length - 1] };
          last.close = nextPrice;
          last.high = Math.max(last.high, nextPrice);
          last.low = Math.min(last.low, nextPrice);
          candles[candles.length - 1] = last;
        }

        return {
          ...previous,
          XAUUSD: candles,
        };
      });

      setPositions((previous) =>
        previous.map((position) => {
          const instrument = updated.find(
            (item) => item.symbol === position.symbol
          );
          const currentPrice = instrument?.price ?? position.currentPrice;

          return {
            ...position,
            currentPrice,
            profit: calculateProfit(position, currentPrice),
          };
        })
      );
    };

    const scheduleWindow = () => {
      if (!active) return;

      const count = Math.random() < 0.5 ? 2 : 3;
      const offsets = Array.from(
        { length: count },
        () => Math.random() * 850
      ).sort((a, b) => a - b);

      let index = 0;
      let previousOffset = 0;
      scheduledTimers = [];

      const scheduleNext = () => {
        if (!active) return;

        if (index >= count) {
          windowTimer = window.setTimeout(
            scheduleWindow,
            Math.max(0, 1000 - previousOffset)
          );
          return;
        }

        const targetOffset = offsets[index++];
        const delay = Math.max(0, targetOffset - previousOffset);
        previousOffset = targetOffset;

        const timer = window.setTimeout(() => {
          updateGoldTick();
          scheduleNext();
        }, delay);

        scheduledTimers.push(timer);
      };

      scheduleNext();
    };

    scheduleWindow();

    return () => {
      active = false;
      window.clearTimeout(windowTimer);
      scheduledTimers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);
  useEffect(() => {
    return () => window.clearTimeout(messageTimer.current);
  }, []);

  const floating = positions.reduce(
    (total, position) => total + position.profit,
    0
  );

  const equity = balance + floating;

  const usedMargin = positions.reduce(
    (total, position) =>
      total +
      (position.openPrice *
        getContractSize(position.symbol) *
        position.lots) /
        Number(leverage.split(":")[1]),
    0
  );

  const freeMargin = equity - usedMargin;
  const marginLevel = usedMargin > 0 ? (equity / usedMargin) * 100 : 0;

  const netProfit = history.reduce(
    (total, trade) => total + trade.profit,
    0
  );

  const filtered = market.filter((instrument) => {
    const matchesSearch =
      instrument.symbol.toLowerCase().includes(search.toLowerCase()) ||
      instrument.name.toLowerCase().includes(search.toLowerCase());

    return matchesSearch;
  });

  function notify(text) {
    setMessage(text);
    window.clearTimeout(messageTimer.current);
    messageTimer.current = window.setTimeout(() => setMessage(""), 2500);
  }

  function openOrder(side) {
    setOrderSide(side);
    setShowOrder(true);
  }

  function executeOrder() {
    const volume = Number(lots);

    if (!Number.isFinite(volume) || volume < 0.01) {
      notify("Minimum volume is 0.01 lots");
      return;
    }

    const instrument = marketRef.current.find(
      (item) => item.symbol === selected
    );

    if (!instrument) return;

    const margin =
      (instrument.price *
        getContractSize(instrument.symbol) *
        volume) /
      Number(leverage.split(":")[1]);

    if (margin > freeMargin) {
      notify("Not enough free margin");
      return;
    }

    const position = {
      id: Date.now(),
      symbol: instrument.symbol,
      name: instrument.name,
      type: orderSide,
      lots: volume,
      openPrice: instrument.price,
      currentPrice: instrument.price,
      profit: 0,
      time: new Date().toLocaleString(),
    };

    setPositions((previous) => [...previous, position]);
    setShowOrder(false);
    setActiveTab("Trade");

  }

  function closePosition(id) {
    const position = positions.find((item) => item.id === id);
    if (!position) return;

    const instrument = marketRef.current.find(
      (item) => item.symbol === position.symbol
    );

    const closePrice = instrument?.price ?? position.currentPrice;
    const finalProfit = calculateProfit(position, closePrice);

    setBalance((previous) => previous + finalProfit);

    setHistory((previous) => [
      {
        ...position,
        closePrice,
        profit: finalProfit,
        closeTime: new Date().toLocaleString(),
      },
      ...previous,
    ]);

    setPositions((previous) =>
      previous.filter((item) => item.id !== id)
    );


  }


  function closePositionsByResult(filter) {
    const market = marketRef.current;

    const closedPositions = positions
      .map((position) => {
        const instrument = market.find((item) => item.symbol === position.symbol);
        const closePrice = instrument?.price ?? position.currentPrice;
        const finalProfit = calculateProfit(position, closePrice);

        return {
          ...position,
          closePrice,
          profit: finalProfit,
          closeTime: new Date().toLocaleString(),
        };
      })
      .filter((position) => {
        if (filter === "profitable") return position.profit > 0;
        if (filter === "losing") return position.profit < 0;
        return true;
      });

    if (closedPositions.length === 0) {
      setShowPositionMenu(false);

      return;
    }

    const totalProfit = closedPositions.reduce(
      (total, position) => total + position.profit,
      0
    );

    const closedIds = new Set(closedPositions.map((position) => position.id));

    setBalance((previous) => previous + totalProfit);
    setHistory((previous) => [...closedPositions, ...previous]);
    setPositions((previous) =>
      previous.filter((position) => !closedIds.has(position.id))
    );

    setShowPositionMenu(false);
}
  function resetAccount() {
    setBalance(initialBalance);
    setPositions([]);
    setHistory([]);
    setHistoryView("Positions");
    notify("Demo account has been reset");
  }

  function selectInstrument(symbol) {
    setSelected(symbol);
    setActiveTab("Chart");
    setShowInstrumentActions(false);
  }

  function renderQuotes() {
    return (
      <div className="screen quotes-screen mt5-quotes-screen">
        <div className="mt5-quotes-header">
          <button
            className="mt5-header-button"
            onClick={() => setShowInstrumentActions(!showInstrumentActions)}
            aria-label="Menu"
          >
            <Icon name="quotes" size={25} />
          </button>
          <h1>Quotes</h1>
          <div className="mt5-header-placeholder" />
        </div>

        {showInstrumentActions && (
          <div className="instrument-action-menu">
            <button
              onClick={() => {
                setShowInstrumentActions(false);
                notify("Symbol editing is not available yet");
              }}
            >
              Edit symbols
            </button>
            <button onClick={() => setShowInstrumentActions(false)}>
              Advanced view
            </button>
          </div>
        )}

        <div className="mt5-search-bar">
          <Icon name="search" size={22} />
          <input
            placeholder="enter symbol for search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search && (
            <button onClick={() => setSearch("")} aria-label="Clear search">
              <Icon name="close" size={18} />
            </button>
          )}
        </div>

        <div className="mt5-quotes-table">
          <div className="mt5-quotes-column-head">
            <span>Symbol</span>
            <span>Bid</span>
            <span>Ask</span>
            <span>Day %</span>
          </div>

          <div className="mt5-quotes-list">
            {filtered.map((instrument) => {
              const spread = getVolatility(instrument.symbol) * 0.12;
              const bid = instrument.price - spread / 2;
              const ask = instrument.price + spread / 2;
              const positive = instrument.change >= 0;
              const selectedRow = selected === instrument.symbol;

              return (
                <button
                  className={`mt5-quote-row ${selectedRow ? "selected" : ""}`}
                  key={instrument.symbol}
                  onClick={() => selectInstrument(instrument.symbol)}
                >
                  <span className="mt5-table-symbol">{instrument.symbol}</span>
                  <span className={`mt5-table-price ${positive ? "price-up" : "price-down"}`}>
                    {formatPrice(bid, instrument.symbol)}
                  </span>
                  <span className={`mt5-table-price ${positive ? "price-up" : "price-down"}`}>
                    {formatPrice(ask, instrument.symbol)}
                  </span>
                  <span className={`mt5-table-change ${positive ? "price-up" : "price-down"}`}>
                    {instrument.change.toFixed(2)}%
                  </span>
                </button>
              );
            })}

            {filtered.length === 0 && (
              <div className="empty-state">No symbols found</div>
            )}
          </div>
        </div>

        <div className="market-data-note">
          XAUUSD XAUS: {goldFeed.status} Ãƒâ€šÃ‚Â· Reference:{" "}
          {goldFeed.reference
            ? formatPrice(goldFeed.reference, "XAUUSD")
            : "waiting"}{" "}
          Ãƒâ€šÃ‚Â· Simulated ticks: 2ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Å“3/sec Ãƒâ€šÃ‚Â· Other symbols: demo data
        </div>
      </div>
    );
  }

  function renderChart() {
    const allCandles = candlesBySymbol[selected] || [];
    const visibleCount = Math.max(12, Math.min(114, Math.round(38 / candleZoom)));
    const candleStep = 342 / visibleCount;
    const candleBodyWidth = Math.max(1.5, Math.min(12, candleStep * 2 / 3));
    const maxOffset = Math.max(0, allCandles.length - visibleCount);
    const safeOffset = Math.min(chartOffset, maxOffset);
    const endIndex = allCandles.length - safeOffset;
    const startIndex = Math.max(0, endIndex - visibleCount);
    const candles = allCandles.slice(startIndex, endIndex);
    const prices = candles.flatMap((candle) => [candle.high, candle.low]);
    const rawMax = Math.max(...prices, selectedInstrument.price);
    const rawMin = Math.min(...prices, selectedInstrument.price);
    const baseRange = rawMax - rawMin || 1;
    const range = Math.min(5500, Math.max(0.01, baseRange / chartZoom));
    const centerPrice = Math.min(
      5500 - range / 2,
      Math.max(range / 2, (rawMax + rawMin) / 2 + chartPriceShift)
    );
    const max = centerPrice + range / 2;
    const min = centerPrice - range / 2;
    const chartHeight = 210;
    const priceTicks = Array.from({ length: 11 }, (_, index) => ({
      price: max - (range * index / 10),
      y: 8 + (chartHeight * index / 10),
    }));

    const currentAsk =
      selectedInstrument.price + getVolatility(selected) * 0.06;
    const currentBid =
      selectedInstrument.price - getVolatility(selected) * 0.06;

    const priceToY = (price) =>
      8 + ((max - price) / range) * chartHeight;

    const chartPositionLines = positions.filter(
      (position) => position.symbol === selected
    );

    const markerIndices = candles.length
      ? [...new Set([
          0,
          Math.round((candles.length - 1) / 3),
          Math.round(((candles.length - 1) * 2) / 3),
          candles.length - 1,
        ])]
      : [];

    const timeMarkers = markerIndices.map((index) => {
      const candle = candles[index];
      const timestamp = candle.timestamp ||
        (Date.now() - (candles.length - 1 - index) * 60000);
      const date = new Date(timestamp);
      const sameDay = date.toDateString() === new Date().toDateString();

      const label = sameDay
        ? date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })
        : date.toLocaleDateString([], {
            day: "2-digit",
            month: "2-digit",
          }) + " " + date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          });

      return {
        x: 8 + index * candleStep + candleBodyWidth / 2,
        label,
      };
    });

    return (
      <div className="screen chart-screen">
        <div className="chart-top-controls">
          <button className="sell-button" onClick={() => openOrder("SELL")}>
            <span>SELL</span>
            <strong>
              {formatPrice(
                selectedInstrument.price - getVolatility(selected) * 0.06,
                selected
              )}
            </strong>
          </button>

          <div className="chart-lot-controls">
            <select
              aria-label="Select volume"
              value={lots}
              onChange={(event) => setLots(event.target.value)}
            >
              {["0.01", "0.02", "0.03", "0.05", "0.10", "0.20", "0.30", "0.50", "1.00", "2.00", "5.00", "10.00"].map((volume) => (
                <option key={volume} value={volume}>
                  {volume}
                </option>
              ))}
            </select>
          </div>
<button className="buy-button" onClick={() => openOrder("BUY")}>
            <span>BUY</span>
            <strong>
              {formatPrice(
                selectedInstrument.price + getVolatility(selected) * 0.06,
                selected
              )}
            </strong>
          </button>
        </div>

        <div className="chart-area">
          <div className="chart-overlay-header">
            <strong>{selectedInstrument.symbol}</strong>

            <select
              className="chart-timeframe-select"
              value={timeframe}
              onChange={(event) => setTimeframe(event.target.value)}
              aria-label="Select chart timeframe"
            >
              {["M1", "M5", "M15", "M30", "H1", "H4", "D1", "W1", "MN"].map(
                (item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                )
              )}
            </select>
          </div>

          <svg
            className="candlestick-chart"
            viewBox="0 0 360 230"
            preserveAspectRatio="none"
            onPointerDown={(event) => {
              event.preventDefault();

              const pointers = chartPointersRef.current;
              pointers.set(event.pointerId, {
                x: event.clientX,
                y: event.clientY,
              });

              if (pointers.size >= 2) {
                const pair = Array.from(pointers.values()).slice(0, 2);
                const distance = Math.hypot(
                  pair[1].x - pair[0].x,
                  pair[1].y - pair[0].y
                );

                chartPinchRef.current = {
                  startDistance: Math.max(1, distance),
                  startZoom: candleZoom,
                };
                chartPanRef.current = null;
              } else {
                chartPanRef.current = {
                  pointerId: event.pointerId,
                  startX: event.clientX,
                  startY: event.clientY,
                  startOffset: safeOffset,
                  startShift: chartPriceShift,
                };
              }

              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              const pointers = chartPointersRef.current;

              if (!pointers.has(event.pointerId)) return;

              pointers.set(event.pointerId, {
                x: event.clientX,
                y: event.clientY,
              });

              if (pointers.size >= 2) {
                const pinch = chartPinchRef.current;
                if (!pinch) return;

                const pair = Array.from(pointers.values()).slice(0, 2);
                const distance = Math.hypot(
                  pair[1].x - pair[0].x,
                  pair[1].y - pair[0].y
                );

                const nextZoom =
                  pinch.startZoom * distance / pinch.startDistance;

                setCandleZoom(Math.max(0.25, Math.min(4.8, nextZoom)));
                return;
              }

              const drag = chartPanRef.current;
              if (!drag || drag.pointerId !== event.pointerId) return;

              const dx = event.clientX - drag.startX;
              const dy = event.clientY - drag.startY;

              if (Math.abs(dx) > Math.abs(dy)) {
                setChartOffset(Math.max(
                  0,
                  Math.min(
                    maxOffset,
                    drag.startOffset + Math.round(dx / (candleStep * 0.9))
                  )
                ));
              } else {
                setChartPriceShift(
                  drag.startShift + dy * baseRange / chartHeight
                );
              }
            }}
            onPointerUp={(event) => {
              const pointers = chartPointersRef.current;
              pointers.delete(event.pointerId);

              if (pointers.size < 2) {
                chartPinchRef.current = null;
              }

              if (pointers.size === 1) {
                const remaining = Array.from(pointers.entries())[0];

                chartPanRef.current = {
                  pointerId: remaining[0],
                  startX: remaining[1].x,
                  startY: remaining[1].y,
                  startOffset: chartOffset,
                  startShift: chartPriceShift,
                };
              } else {
                chartPanRef.current = null;
              }
            }}
            onPointerCancel={(event) => {
              const pointers = chartPointersRef.current;
              pointers.delete(event.pointerId);
              chartPinchRef.current = null;
              chartPanRef.current = null;
            }}
          >
            {priceTicks.map((tick, index) => (
              <line
                key={index}
                x1="0"
                x2="360"
                y1={tick.y}
                y2={tick.y}
                className="chart-grid-line"
              />
            ))}

            {timeMarkers.map((marker, index) => (
              <line
                key={"time-grid-" + index}
                x1={marker.x}
                x2={marker.x}
                y1="8"
                y2="218"
                className="chart-time-grid-line"
              />
            ))}

            {candles.map((candle, index) => {
              const x = 8 + index * candleStep;
              const yHigh = 8 + ((max - candle.high) / range) * chartHeight;
              const yLow = 8 + ((max - candle.low) / range) * chartHeight;
              const yOpen = 8 + ((max - candle.open) / range) * chartHeight;
              const yClose = 8 + ((max - candle.close) / range) * chartHeight;
              const rising = candle.close >= candle.open;

              return (
                <g key={index} className={rising ? "candle-up" : "candle-down"}>
                  <line
                    x1={x + candleBodyWidth / 2}
                    x2={x + candleBodyWidth / 2}
                    y1={yHigh}
                    y2={yLow}
                  />
                  <rect
                    x={x}
                    y={Math.min(yOpen, yClose)}
                    width={candleBodyWidth}
                    height={Math.max(1.5, Math.abs(yClose - yOpen))}
                  />
                </g>
              );
            })}
            <g className="chart-position-overlays">
              {chartPositionLines.map((position) => {
                const y = priceToY(position.openPrice);

                if (y < 8 || y > 218) return null;

                const isBuy = position.type === "BUY";
                const lineColor = isBuy ? "#1683f8" : "#e53935";

                return (
                  <g key={"position-line-" + position.id}>
                    <line
                      x1="0"
                      x2="360"
                      y1={y}
                      y2={y}
                      stroke={lineColor}
                      strokeWidth="0.42"
                      strokeDasharray="5 3"
                    />
                    <text
                      x="5"
                      y={Math.max(13, y - 4)}
                      fill={lineColor}
                      stroke="#ffffff"
                      strokeWidth="3"
                      paintOrder="stroke"
                      fontSize="9"
                      fontWeight="bold"
                    >
                      {`${position.type} ${Number(position.lots).toFixed(2)}`}
                    </text>
                  </g>
                );
              })}
            </g>

            {(() => {
              const askY = priceToY(currentAsk);

              if (askY < 8 || askY > 218) return null;

              return (
                <g className="chart-ask-overlay">
                  <line
                    x1="0"
                    x2="360"
                    y1={askY}
                    y2={askY}
                    stroke="#1683f8"
                    strokeWidth="0.49"
                    strokeDasharray="4 2"
                  />

                </g>
              );
            })()}

            {(() => {
              const bidY = priceToY(currentBid);

              if (bidY < 8 || bidY > 218) return null;

              return (
                <g className="chart-bid-overlay">
                  <line
                    x1="0"
                    x2="360"
                    y1={bidY}
                    y2={bidY}
                    stroke="#e53935"
                    strokeWidth="0.49"
                    strokeDasharray="4 2"
                  />
                </g>
              );
            })()}
          </svg>

          <div
            className="chart-price-scale"
            onPointerDown={(event) => {
              event.preventDefault();
              chartScaleDragRef.current = {
                pointerId: event.pointerId,
                startY: event.clientY,
                startZoom: chartZoom,
              };
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              const drag = chartScaleDragRef.current;
              if (!drag || drag.pointerId !== event.pointerId) return;
              const movement = drag.startY - event.clientY;
              const nextZoom = drag.startZoom * Math.exp(movement / 180);
              setChartZoom(Math.min(100000, Math.max(0.0001, nextZoom)));
            }}
            onPointerUp={() => { chartScaleDragRef.current = null; }}
            onPointerCancel={() => { chartScaleDragRef.current = null; }}
            aria-label="Chart price scale. Drag up to zoom in and down to zoom out."
            title="Drag up to zoom in, drag down to zoom out"
          >
            {priceTicks.map((tick, index) => (
              <span
                key={index}
                style={{ top: `${(index / 10) * 100}%` }}
              >
                {formatPrice(tick.price, selected)}
              </span>
            ))}

            {currentAsk >= min && currentAsk <= max && (
              <span
                className="chart-ask-price-label"
                style={{
                  top: `${(priceToY(currentAsk) / 230) * 100}%`,
                  left: "50%", 
                  transform: "translate(-50%, -50%)",
                  position: "absolute",
                  zIndex: 5,
                  width: "48px", textAlign: "center", boxSizing: "border-box", padding: "2px 3px",
                  background: "#1683f8",
                  color: "#ffffff",
                  fontSize: "9px",
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                  borderRadius: "2px",
                }}
              >
                {formatPrice(currentAsk, selected)}
              </span>
            )}

            {currentBid >= min && currentBid <= max && (
              <span
                className="chart-bid-price-label"
                style={{
                  top: `${(priceToY(currentBid) / 230) * 100}%`,
                  left: "50%", 
                  transform: "translate(-50%, -50%)",
                  position: "absolute",
                  zIndex: 5,
                  width: "48px", textAlign: "center", boxSizing: "border-box", padding: "2px 3px",
                  background: "#e53935",
                  color: "#ffffff",
                  fontSize: "9px",
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                  borderRadius: "2px",
                }}
              >
                {formatPrice(currentBid, selected)}
              </span>
            )}
          </div>
        </div>

        <div className="chart-time-labels">
          {timeMarkers.map((marker, index) => (
            <span
              key={"time-label-" + index}
              className={
                index === 0
                  ? "time-label-first"
                  : index === timeMarkers.length - 1
                    ? "time-label-last"
                    : "time-label-middle"
              }
              style={{ left: (marker.x / 360) * 100 + "%" }}
            >
              {marker.label}
            </span>
          ))}
        </div>
      </div>
    );
  }

  function renderTrade() {
    const money = (value) =>
      Number(value).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).replace(/,/g, "\u202F");

    return (
      <div className="screen trade-screen">
        <div
          className="trade-account-header"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            minHeight: "88px",
            padding: "12px 22px",
            boxSizing: "border-box",
          }}
        >
          <button
            className="trade-wallet-button"
            aria-label="Demo account"
            onClick={() => setShowBalanceMenu(true)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              flex: "0 0 38.4px",
              padding: "0 0 0 4px",
              boxSizing: "border-box",
              border: 0,
              background: "transparent",
              color: "#858585",
            }}
          >
            <Icon name="wallet" size={25.6} />
          </button>

          <strong
            className="trade-floating-total"
            style={{
              flex: "1",
              textAlign: "center",
              whiteSpace: "nowrap",
              fontSize: "26.4px",
              fontWeight: 700,
              letterSpacing: "0",
              color: positions.length === 0
                ? "#222222"
                : floating < 0
                  ? "#e53935"
                  : "#1683f8",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {positions.length === 0
              ? "USD"
              : `${floating < 0 ? "-" : ""}${money(Math.abs(floating))} USD`}
          </strong>

          <button
            className="trade-add-button"
            aria-label="New demo order"
            onClick={() => openOrder("BUY")}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "0 0 48px",
              padding: 0,
              border: 0,
              background: "transparent",
              color: "#858585",
            }}
          >
            <Icon name="plus" size={34} />
          </button>
        </div>

        <div
          className="trade-account-details"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0",
            marginTop: "-39.2px",
            padding: "7.2px 28px 0.4px",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          {[
            ["Balance:", balance],
            ["Equity:", equity],
            ...(positions.length > 0 ? [["Margin:", usedMargin]] : []),
            ["Free Margin:", freeMargin],
            ...(positions.length > 0 ? [["Margin Level (%):", marginLevel]] : []),
          ].map(([label, value]) => (
            <div
              className="trade-detail-row"
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                minHeight: "28.8px",
                gap: "12px",
                fontSize: "12.8px",
                lineHeight: 1.2,
                letterSpacing: "0",
              }}
            >
              <span style={{ fontWeight: 400 }}>{label}</span>
              <strong
                style={{
                  fontWeight: 400,
                  textAlign: "right",
                  fontVariantNumeric: "tabular-nums",
                  whiteSpace: "nowrap",
                }}
              >
                {money(value)}
              </strong>
            </div>
          ))}
        </div>

        {positions.length > 0 && (
        <div
          className="trade-section-heading"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            height: "20.58px", minHeight: "20.58px",
            padding: "0 16px",
            boxSizing: "border-box",
            background: "#f3f3f3",
          }}
        >
          <strong style={{ fontSize: "12.8px", fontWeight: 700 }}>
            Positions
          </strong>
          <button
            aria-label="Position options"
            onClick={() => setShowPositionMenu((previous) => !previous)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0", width: "20.58px", height: "20.58px",
              border: 0,
              background: "transparent",
              color: "#929292",
            }}
          >
            <Icon name="more" size={22} />
          </button>
        </div>
        )}

        {showPositionMenu && createPortal((
          <div
            className="trade-bulk-menu-backdrop"
            onClick={() => setShowPositionMenu(false)}
          >
            <div
              className="trade-bulk-menu"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="trade-bulk-menu-title">
                Bulk Operations
              </div>

              <button
                className="trade-bulk-menu-action"
                onClick={() => closePositionsByResult("all")}
              >
                Close All Positions
              </button>

              {positions.some((position) => position.profit > 0) && (
                <button
                  className="trade-bulk-menu-action"
                  onClick={() => closePositionsByResult("profitable")}
                >
                  Close Profitable Positions
                </button>
              )}

              {positions.some((position) => position.profit < 0) && (
                <button
                  className="trade-bulk-menu-action"
                  onClick={() => closePositionsByResult("losing")}
                >
                  Close Losing Positions
                </button>
              )}

              </div>
              <button
                className="trade-bulk-menu-cancel"
                onClick={() => setShowPositionMenu(false)}
              >
                Cancel
              </button>
            </div>
        ), document.body)}
        {positions.length > 0 && (
          <div className="trade-position-list">
            {positions.map((position) => (
              <div className="trade-position-row" key={position.id}>
                <div className="trade-position-left">
                  <div className="trade-position-title">
                    <strong>{position.symbol.toLowerCase().endsWith("m") ? position.symbol : `${position.symbol}m`}</strong>
                    <b className={position.type === "BUY" ? "buy-text" : "sell-text"}>
                      {position.type.toLowerCase()} {position.lots.toFixed(2)}
                    </b>
                  </div>
                  <div className="trade-position-prices">
                    {Number(position.openPrice).toFixed(2)}{" "}<svg className="trade-price-arrow-svg" viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><path d="M1 8 H22" fill="none" stroke="currentColor" strokeWidth="0.8192" strokeLinecap="round" /><path d="M17.63 4.971 L22 8 L17.63 11.029" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>{" "}{Number(position.currentPrice).toFixed(2)}
                  </div>

                </div>
                <strong className={`trade-position-profit ${position.profit >= 0 ? "price-up" : "price-down"}`}>
                  {position.profit < 0 ? "-" : ""}
                  {money(Math.abs(position.profit))}
                </strong>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  function renderHistory() {
    const money = (value) =>
      Number(value).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).replace(/,/g, "\u202F");

    const accountRows = [
      ["Deposit", initialBalance],
      ["Withdrawal", 0],
      ["Profit", netProfit],
      ["Swap", 0],
      ["Commission", 0],
      ["Balance", balance],
    ];

    return (
      <div className="screen history-screen">
        <div className="history-toolbar">
          <button
            className="history-toolbar-icon"
            aria-label="History sorting"
            onClick={() => notify("History sorting")}
          >
            <Icon name="historySort" size={25} />
          </button>

          <div className="history-segment-control">
            {["Positions", "Orders", "Deals"].map((view) => (
              <button
                key={view}
                className={`history-segment ${historyView === view ? "active" : ""}`}
                onClick={() => setHistoryView(view)}
              >
                {view}
              </button>
            ))}
          </div>

          <button
            className="history-toolbar-icon history-period-button"
            aria-label="History period"
            onClick={() => notify("History period filter coming soon")}
          >
            <Icon name="clock" size={27} />
          </button>
        </div>

        {historyView === "Positions" ? (
          <>
            <div className="history-positions-list">
              {history.map((trade) => (
                <div className="history-position-row" key={trade.id}>
                  <div className="history-position-main">
                    <div className="history-position-first-line">
                      <div className="history-position-instrument">
                        <strong>{String(trade.symbol).toLowerCase().endsWith("m") ? String(trade.symbol) : `${trade.symbol}m`}</strong>
                        <span className={trade.type === "BUY" ? "history-buy" : "history-sell"}>
                          {trade.type.toLowerCase()} {trade.lots.toFixed(2)}
                        </span>
                      </div>

                      <strong className={`history-position-profit ${trade.profit >= 0 ? "price-up" : "price-down"}`}>
                        {trade.profit < 0 ? "-" : ""}
                        {money(Math.abs(trade.profit))}
                      </strong>
                    </div>

                    <div className="history-position-second-line">
                      <span className="history-position-prices">
                        {Number(trade.openPrice).toFixed(2)}
                        <svg className="history-price-arrow-svg" viewBox="0 0 24 16" width="24" height="16" aria-hidden="true"><path d="M1 8 H22" fill="none" stroke="currentColor" strokeWidth="0.8192" strokeLinecap="round" /><path d="M17.63 4.971 L22 8 L17.63 11.029" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        {Number(trade.closePrice).toFixed(2)}
                      </span>

                      <span className="history-position-date">
                        {formatHistoryDate(trade.closeTime)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="history-account-summary">
              {accountRows.map(([label, value]) => (
                <div className="history-account-row" key={label}>
                  <span>{label}</span>
                  <strong className={label === "Profit" && value !== 0 ? (value >= 0 ? "price-up" : "price-down") : ""}>
                    {label === "Withdrawal" && value > 0 ? "-" : ""}
                    {money(value)}
                  </strong>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="history-empty history-tab-empty">
            No {historyView.toLowerCase()} available
          </div>
        )}
      </div>
    );
  }

  function renderSettings() {
    const settingsRow = (type, title, subtitle, notice) => (
      <button
        type="button"
        className="mt5-settings-row"
        key={type}
        onClick={() => notify(notice)}
      >
        <SettingsIcon type={type} />
        <span className="mt5-settings-row-copy">
          <strong>{title}</strong>
          {subtitle && <small>{subtitle}</small>}
        </span>
        <span className="mt5-settings-chevron">
          <Icon name="chevron" size={19} />
        </span>
      </button>
    );

    return (
      <div className="screen mt5-settings-screen">
        <div className="mt5-settings-header">
          <h1>Settings</h1>
        </div>

        <div className="mt5-settings-account">
          <button
            type="button"
            className="mt5-settings-account-button"
            onClick={() => notify("Demo account information")}
          >
            <strong>Standard</strong>
            <span>Exness Technologies Ltd</span>
            <span>482337564 - Exness-MT5Real10</span>
            <span>Access Point #5</span>
            <span className="mt5-account-chevron">
              <Icon name="chevron" size={19} />
            </span>
          </button>
        </div>

        <div className="mt5-settings-group">
          {settingsRow("account", "New Account", null, "Account creation is not available in this demo.")}
          {settingsRow("mailbox", "Mailbox", "Welcome to the trading platform - Trading Platform", "Demo mailbox preview")}
          {settingsRow("news", "News", "Market news and updates", "News service preview")}
          {settingsRow("calendar", "Tradays", "Economic calendar", "Economic calendar preview")}
        </div>

        <div className="mt5-settings-group">
          {settingsRow("chat", "Chat and Messages", "Sign in to MQL5.community!", "Community messaging is not connected.")}
          {settingsRow("community", "Traders Community", null, "Traders Community preview")}
          {settingsRow("telegram", "MQL5 Algo Trading", null, "MQL5 Algo Trading preview")}
        </div>

        <div className="mt5-settings-group">
          {settingsRow("otp", "OTP", "One-time password generator", "OTP is not configured in this demo.")}
          {settingsRow("language", "Interface", "English", "Interface language: English")}
          {settingsRow("charts", "Charts", null, "Chart settings preview")}
          {settingsRow("journal", "Journal", null, "Application journal preview")}
        </div>
      </div>
    );
  }


  function renderBalanceMenu() {
    if (!showBalanceMenu) return null;

    return createPortal((
      <div
        className="balance-menu-backdrop"
        onClick={() => setShowBalanceMenu(false)}
      >
        <div
          className="balance-menu-sheet"
          role="dialog"
          aria-label="Balance"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="balance-menu-content">
            <div className="balance-menu-title">Balance</div>
            <div className="balance-menu-description">
              Quickly navigate to account deposit/withdrawal pages<br />on your broker's website
            </div>
          </div>

          <button
            className="balance-menu-action"
            onClick={() => {
              setShowBalanceMenu(false);
              notify("Deposit is unavailable in this demo.");
            }}
          >
            Deposit
          </button>

          <button
            className="balance-menu-action"
            onClick={() => {
              setShowBalanceMenu(false);
              notify("Withdrawal is unavailable in this demo.");
            }}
          >
            Withdrawal
          </button>
        </div>

        <button
          className="balance-menu-cancel"
          onClick={() => setShowBalanceMenu(false)}
        >
          Cancel
        </button>
      </div>
    ), document.body);
  }
  function renderOrderModal() {
    if (!showOrder) return null;

    return (
      <div className="modal-backdrop" onClick={() => setShowOrder(false)}>
        <div className="order-modal" onClick={(event) => event.stopPropagation()}>
          <div className="modal-header">
            <button className="header-icon" onClick={() => setShowOrder(false)}>
              <Icon name="close" />
            </button>
            <h2>New Demo Order</h2>
            <span />
          </div>

          <div className="order-symbol">
            <strong>{selectedInstrument.symbol}</strong>
            <span>{selectedInstrument.name}</span>
          </div>

          <div className="order-price-row">
            <div>
              <span>Bid</span>
              <strong className="sell-text">
                {formatPrice(selectedInstrument.price - getVolatility(selected) * 0.06, selected)}
              </strong>
            </div>
            <div>
              <span>Ask</span>
              <strong className="buy-text">
                {formatPrice(selectedInstrument.price + getVolatility(selected) * 0.06, selected)}
              </strong>
            </div>
          </div>

          <label className="order-field-label" htmlFor="order-volume">
            Volume (lots)
          </label>

          <div className="volume-input-row">
            <button onClick={() => setLots(String(Math.max(0.01, Number(lots) - 0.01).toFixed(2)))}>
              ⌄
            </button>
            <input
              id="order-volume"
              type="number"
              min="0.01"
              step="0.01"
              value={lots}
              onChange={(event) => setLots(event.target.value)}
            />
            <button onClick={() => setLots((Number(lots) + 0.01).toFixed(2))}>
              ⌃
            </button>
          </div>

          <div className="order-side-buttons">
            <button className="sell-button" onClick={() => setOrderSide("SELL")}>
              SELL
            </button>
            <button className="buy-button" onClick={() => setOrderSide("BUY")}>
              BUY
            </button>
          </div>

          <div className="order-selected-side">
            Selected order:{" "}
            <strong className={orderSide === "BUY" ? "buy-text" : "sell-text"}>
              {orderSide}
            </strong>
          </div>

          <button className="confirm-order-button" onClick={executeOrder}>
            Place {orderSide} Demo Order
          </button>

          <p className="order-disclaimer">
            Demo execution only. No real trade will be placed.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <main className="app-content">
        {activeTab === "Quotes" && renderQuotes()}
        {activeTab === "Chart" && renderChart()}
        {activeTab === "Trade" && renderTrade()}
        {activeTab === "History" && renderHistory()}
        {activeTab === "Settings" && renderSettings()}
      </main>

      <nav className="bottom-navigation">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`bottom-tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <Icon name={tab.icon} size={27} />
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      {renderBalanceMenu()}
      {renderOrderModal()}

      {message && <div className="toast-message">{message}</div>}
    </div>
  );
}

export default App;
































