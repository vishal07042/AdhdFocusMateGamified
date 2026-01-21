import "@testing-library/jest-dom";

// Mock PeerJS since it doesn't work in JSDOM environment
global.Peer = class {
	constructor() {
		this.id = "mock-peer-id";
	}
	on(event, callback) {
		if (event === "open") {
			callback("mock-peer-id");
		}
	}
	destroy() {}
};

// Mock MatterJS if necessary or just let it run (it might complain about canvas)
// For deep testing of canvas, we might need to mock Matter.Runner etc.
// But for now, let's keep it simple.
