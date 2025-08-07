const initialState = {
  job: {
    content: [],
  },
};

const mainReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TO_FAVOURITES":
      return {
        ...state,
        job: {
          ...state.job,
          content: [...state.job.content, action.payload],
        },
      };

    case "DELETE":
      return {
        ...state,
        job: {
          ...state.job,
          content: state.job.content.filter((j) => j._id !== action.payload),
        },
      };
    default:
      return state;
  }
};

export default mainReducer;
