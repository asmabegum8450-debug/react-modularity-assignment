import React from "react";
import { Button } from "./SharedComponents";

function ContentA() {
  return (
    <section>
      <h2>Content A</h2>
      <p>This is the content for section A.</p>
      <Button label="Click from Content A" />
    </section>
  );
}

export { ContentA };
