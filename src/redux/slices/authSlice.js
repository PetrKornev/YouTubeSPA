import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginRequest } from '../../api/api';

export const getToken = createAsyncThunk(
  'auth/getToken',
  async (payload, thunkAPI) => {
    try {
      const response = await loginRequest.login(payload);
      const token = response.data.token;
      localStorage.setItem('token', token);
      return token;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Ошибка авторизации'
      );
    }
  }
);

const register = createAsyncThunk(
  'registration/register',
  async (payload, thunkAPI) => {
    try {
      const response = await loginRequest.registration(payload);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Ошибка регистрации'
      );
    }
  }
);

const initialState = {
  token: localStorage.getItem('token') || null,
  isAuth: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getToken.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getToken.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuth = true;
        state.token = action.payload;
      })
      .addCase(getToken.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка авторизации';
      })

      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.isAuth = !!action.payload.token;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка при регистрации';
      });
  },
});

export default authSlice.reducer;
