export const initialState = {
  basket: [],
  user: null,
  pinnedPositions: [],
  selectedNumber: null,
};
const reducer = (state, action) => {
  console.log(action);
  switch (action.type) {
    case "SET_USER":
      return {
        ...state,
        user: action.user,
      };
    case "Add_To_BASKET":
      return {
        ...state,
        basket: [...state.basket, action.item],
      };
    case "REMOVE_FROM_BASKET":
      return { state };
    case "SET_SELECTED_NUMBER":
      return {
        ...state,
        selectedNumber: action.number,
      };
    case "PIN_POSITION":
      if (state.pinnedPositions.includes(action.position)) {
        return {
          ...state,
          pinnedPositions: state.pinnedPositions.filter(p => p !== action.position),
        };
      }
      return {
        ...state,
        pinnedPositions: [...state.pinnedPositions, action.position],
      };
    case "CLEAR_PINNED_POSITIONS":
      return {
        ...state,
        pinnedPositions: [],
      };
    default:
      return state;
  }
};
export default reducer;
