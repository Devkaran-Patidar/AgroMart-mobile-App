import React from "react";

import ScreenShell from "./ScreenShell";

export default function PlaceholderScreen({ title, subtitle }) {
  return <ScreenShell title={title} subtitle={subtitle || "Starter screen"} />;
}