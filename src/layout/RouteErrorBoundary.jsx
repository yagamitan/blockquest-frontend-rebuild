import { Component } from "react";
import { Link } from "react-router";
import { LocalText } from "../language/LanguageContext";

export default class RouteErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <section className="feature-page" role="alert">
      <h1><LocalText>This page could not be opened</LocalText></h1>
      <p><LocalText>Try refreshing the page or return to the learning map.</LocalText></p>
      <button type="button" onClick={() => window.location.reload()}><LocalText>Refresh page</LocalText></button>{" "}
      <Link to="/"><LocalText>Back to learning</LocalText></Link>
    </section>;
  }
}
