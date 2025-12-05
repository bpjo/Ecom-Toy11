"use client";

import { Provider } from "react-redux";
import store from "../redux/store";
import Navbar from "./Navbar";
import { Toaster } from "react-hot-toast";

export default function ClientLayout({ children }) {
  return (
    <Provider store={store}>
      <Navbar />
      <div className="md:pt-20">
        {children}
      </div>
      <Toaster position="bottom-right" />
    </Provider>
  );
}
