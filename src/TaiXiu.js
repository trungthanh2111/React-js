import React, { useState } from "react";

function TaiXiu() {
  const [dice, setDice] = useState([1, 1, 1]);
  const [isRolling, setIsRolling] = useState(false);
  const [betType, setBetType] = useState("");
  const [betAmount, setBetAmount] = useState(0);
  const [money, setMoney] = useState(1000);
  const [message, setMessage] = useState("");
  const [isCovered, setIsCovered] = useState(true);
  const [isResultReady, setIsResultReady] = useState(false);
  const [dragStartY, setDragStartY] = useState(null);

  const rollDice = () => {
    if (isRolling) return;
    if (!betType) return setMessage("❗ Hãy chọn Tài hoặc Xỉu trước!");
    if (betAmount <= 0) return setMessage("❗ Vui lòng nhập số tiền cược hợp lệ!");
    if (betAmount > money) return setMessage("❗ Bạn không đủ tiền để cược!");

    setIsRolling(true);
    setIsCovered(true);
    setIsResultReady(false);
    setMessage("🎲 Đang quay...");

    setTimeout(() => {
      const newDice = [
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1,
      ];
      setDice(newDice);
      setIsRolling(false);
      setIsResultReady(true);
      setMessage("✨ Đã có kết quả! Kéo hoặc nhấn để mở chén!");
    }, 1500);
  };

  const openBowl = () => {
    if (isRolling) return setMessage("⏳ Đang quay, không thể mở chén!");
    if (!isResultReady) return setMessage("⛔ Chưa có kết quả!");
    if (!isCovered) return;

    setIsCovered(false);
    const total = dice.reduce((a, b) => a + b, 0);
    const result = total >= 11 ? "Tài" : "Xỉu";

    let newMoney = money;
    let msg = "";
    if (result === betType) {
      newMoney += betAmount;
      msg = `🎉 Bạn thắng! (${result} - Tổng ${total}) +${betAmount}$`;
    } else {
      newMoney -= betAmount;
      msg = `😢 Bạn thua! (${result} - Tổng ${total}) -${betAmount}$`;
    }

    setMoney(newMoney);
    setMessage(msg);
    setIsResultReady(false);
  };

  const handleMouseDown = (e) => {
    if (isRolling || !isResultReady) return;
    setDragStartY(e.clientY);
  };

  const handleMouseUp = (e) => {
    if (!dragStartY) return;
    const dragDistance = dragStartY - e.clientY;
    if (dragDistance > 50) openBowl(); // giảm xuống 50px cho dễ mở
    setDragStartY(null);
  };

  const betOptions = [10, 50, 100, 500];

  return (
    <div style={styles.container}>
      <h1 style={{ color: "#ff9800" }}>🎰 Game Tài Xỉu React</h1>
      <p style={{ fontSize: "20px" }}>💵 Số dư: {money}$</p>

      {/* 🔹 Chọn Tài/Xỉu */}
      <div style={styles.controls}>
        <button
          style={{
            ...styles.btn,
            backgroundColor: betType === "Tài" ? "#ff5722" : "#ccc",
          }}
          onClick={() => setBetType("Tài")}
          disabled={isRolling}
        >
          Tài
        </button>
        <button
          style={{
            ...styles.btn,
            backgroundColor: betType === "Xỉu" ? "#4caf50" : "#ccc",
          }}
          onClick={() => setBetType("Xỉu")}
          disabled={isRolling}
        >
          Xỉu
        </button>
      </div>

      {/* 🔹 Khu vực xúc xắc */}
      <div style={styles.diceArea}>
        <div style={styles.diceContainer}>
          {dice.map((num, i) => (
            <div
              key={i}
              style={{
                ...styles.dice,
                animation: isRolling ? "shake 0.5s infinite" : "none",
                opacity: isRolling ? 0.3 : 1, // luôn hiện xúc xắc khi có kết quả
              }}
            >
              🎲 {num}
            </div>
          ))}
        </div>

        {/* 🔹 Chén úp */}
        <div
          style={{
            ...styles.bowl,
            transform: isCovered
              ? "translate(-50%, 0)"
              : "translate(50%, 160px) rotateX(-40deg)",
            cursor: isResultReady ? "grab" : "not-allowed",
            opacity: isRolling ? 0.6 : 1,
          }}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onClick={() => !isRolling && isResultReady && openBowl()} // click cũng mở được
          title={
            isRolling
              ? "⏳ Đang quay..."
              : !isResultReady
              ? "⛔ Chưa có kết quả"
              : "🖐 Kéo hoặc nhấn để mở chén"
          }
        >
          🥣
        </div>
      </div>

      {/* 🔹 Đặt cược */}
      <div style={styles.betSection}>
        <input
          type="number"
          placeholder="💰 Nhập tiền cược"
          value={betAmount}
          onChange={(e) => setBetAmount(Number(e.target.value))}
          style={styles.input}
          disabled={isRolling}
        />
        <div style={styles.betButtons}>
          {betOptions.map((val) => (
            <button
              key={val}
              onClick={() => setBetAmount(val)}
              style={{
                ...styles.betOption,
                backgroundColor: betAmount === val ? "#2196f3" : "#eee",
                color: betAmount === val ? "#fff" : "#333",
              }}
              disabled={isRolling}
            >
              {val}$
            </button>
          ))}
        </div>
      </div>

      <button onClick={rollDice} style={styles.playBtn} disabled={isRolling}>
        {isRolling ? "🎲 Đang quay..." : "🎯 Quay xúc xắc"}
      </button>

      <p style={{ marginTop: "20px", fontSize: "18px" }}>{message}</p>

      <style>
        {`
          @keyframes shake {
            0% { transform: rotate(0deg); }
            25% { transform: rotate(10deg); }
            50% { transform: rotate(-10deg); }
            75% { transform: rotate(10deg); }
            100% { transform: rotate(0deg); }
          }
        `}
      </style>
    </div>
  );
}

const styles = {
controls:
{
  top: "-50px"
}, 
 container: 
{ 
  textAlign: "center", 
  marginTop: "50px", fontFamily: "Arial" },
  diceArea: {
  position: "relative",
  display: "inline-block",
  marginTop: "50px",     // đẩy cả cụm xúc xắc xuống thấp hơn
  height: "180px",       // cố định chiều cao vùng xúc xắc
},
  diceContainer: { display: "flex", justifyContent: "center", gap: "20px" },
  dice: {
    fontSize: "40px",
    width: "70px",
    height: "70px",
    borderRadius: "10px",
    backgroundColor: "#fff",
    boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "opacity 0.3s ease",
  },
 bowl: {
  position: "absolute",
  top: "-30px",          // nâng chén lên cao hơn
  left: "50%",
  fontSize: "150px",     // tăng kích thước chén
  userSelect: "none",
  transition: "transform 1s ease",
  cursor: "grab",
  zIndex: 10,     
       // đảm bảo chén ở trên xúc xắc
},
  controls: { marginTop: "10px", marginBottom: "15px" },
  btn: {
    border: "none",
    padding: "10px 20px",
    margin: "0 10px",
    borderRadius: "8px",
    fontSize: "18px",
    cursor: "pointer",
    transition: "0.3s",
  },
  betSection: { marginTop: "10px" },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    width: "200px",
  },
  betButtons: { marginTop: "10px" },
  betOption: {
    margin: "5px",
    border: "none",
    padding: "8px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
  },
  playBtn: {
    marginTop: "20px",
    padding: "12px 25px",
    fontSize: "18px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2196f3",
    color: "#fff",
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default TaiXiu;
