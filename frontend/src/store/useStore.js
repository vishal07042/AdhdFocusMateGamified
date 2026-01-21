import { create } from "zustand";

const useStore = create((set) => ({
	// Basic state for the app
	roomId: null,
	setRoomId: (id) => set({ roomId: id }),

	// Peer state (we can move this from Context to Zustand if preferred later,
	// but keeping it simple for now)
	peers: {},
	addPeer: (peerId, stream) =>
		set((state) => ({
			peers: { ...state.peers, [peerId]: stream },
		})),
	removePeer: (peerId) =>
		set((state) => {
			const newPeers = { ...state.peers };
			delete newPeers[peerId];
			return { peers: newPeers };
		}),

	// UI state
	isMuted: false,
	toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),

	isVideoOff: false,
	toggleVideo: () => set((state) => ({ isVideoOff: !state.isVideoOff })),
}));

export default useStore;
