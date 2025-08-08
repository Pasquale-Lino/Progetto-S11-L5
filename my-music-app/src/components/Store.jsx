// Store.jsx
import { createStore } from 'redux';

const initialState = {
  favorites: [],
  currentTrack: null,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case 'ADD_FAVORITE':
      return { ...state, favorites: [...state.favorites, action.track] };
    case 'REMOVE_FAVORITE':
      return { ...state, favorites: state.favorites.filter((track) => track.id !== action.track.id) };
    case 'SET_CURRENT_TRACK':
      return { ...state, currentTrack: action.track };
    default:
      return state;
  }
};

const store = createStore(reducer);

export default store;