import { createSlice } from "@reduxjs/toolkit";
import { updateProfile } from "../Services/ProfileService";
import { errorNotification } from "../Services/NotificationService";

const ProfileSlice = createSlice({
    name: "profile",
    initialState: {} as any,
    reducers: {
        changeProfile: (_state, action) => {
            updateProfile(action.payload).catch((err) => {
                const msg = err?.response?.data?.errorMessage || "Failed to save profile changes.";
                errorNotification("Save Failed", msg);
            });
            return action.payload;
        },
        setProfile: (_state, action) => {
            return action.payload;
        }
    }
});

export const { changeProfile, setProfile } = ProfileSlice.actions;
export default ProfileSlice.reducer;
