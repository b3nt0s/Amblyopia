function Pong() {
	return (
<game-body>
    <div class="game-container">
        <h1 id="scoreboard">0 : 0</h1>
        <game-canvas id="pongCanvas" width="800" height="500"></game-canvas>
    </div>
    <script src="PongScript.js"></script>
</game-body>);
};

export default Pong;

