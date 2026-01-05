import { Link } from "react-router";
import { NavMenu as AppBridgeNavMenu } from "@shopify/app-bridge-react";

export function NavMenu() {
  return (
    <AppBridgeNavMenu>
      <Link to="/dashboard">
        Dashboard
      </Link>
      <Link to="/returns">
        Return Requests
      </Link>
      <Link to="/settings">
        Settings
      </Link>
      <Link to="/" rel="home">
        Shop Information
      </Link>
    </AppBridgeNavMenu>
  );
}