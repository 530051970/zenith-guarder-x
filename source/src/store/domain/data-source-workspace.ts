import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// Define a type for the slice state
interface DataSourceWorkspaceState {
  currentSessionId: string;
//   documentList: string[];
//   activeDocumentId: string;
//   latestUserMessage: string;
//   currentUser: ChatSessionType | null;
//   autoSendMessage: string;
}

// Define the initial state using that type
const initialState: DataSourceWorkspaceState = {
  currentSessionId: '',
//   documentList: [],
//   activeDocumentId: '',
//   latestUserMessage: '',
//   currentUser: null,
//   autoSendMessage: '',
};

export const dataSourceWorkspaceSlice = createSlice({
  name: 'dataSourceWorkspace',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    setCurrentSessionId: (state, action: PayloadAction<string>) => {
      state.currentSessionId = action.payload;
    },
    // addDocumentList: (state, action: PayloadAction<string[]>) => {
    //   state.documentList = [...state.documentList, ...action.payload];
    // },
    // clearDocumentList: (state) => {
    //   state.documentList = [];
    // },
    // setActiveDocumentId: (state, action: PayloadAction<string>) => {
    //   state.activeDocumentId = action.payload;
    // },
    // setLatestUserMessage: (state, action: PayloadAction<string>) => {
    //   state.latestUserMessage = action.payload;
    // },
    // setCurrentUser: (state, action: PayloadAction<ChatSessionType | null>) => {
    //   state.currentUser = action.payload;
    // },
    // setAutoSendMessage: (state, action: PayloadAction<string>) => {
    //   state.autoSendMessage = action.payload;
    // },
    // clearAutoSendMessage: (state) => {
    //   state.autoSendMessage = '';
    // },
  },
});

export const {
//   setCurrentSessionId,
//   addDocumentList,
//   clearDocumentList,
//   setActiveDocumentId,
//   setLatestUserMessage,
//   setCurrentUser,
//   setAutoSendMessage,
//   clearAutoSendMessage,
} = dataSourceWorkspaceSlice.actions;

export default dataSourceWorkspaceSlice.reducer;
