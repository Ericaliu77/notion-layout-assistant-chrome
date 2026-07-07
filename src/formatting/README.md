# Formatting Core

This directory is reserved for pure selection-formatting logic.

Formatting modules must not import DOM, React, Chrome extension APIs, or storage
adapters. Later implementation issues should add deterministic conversion tests
here before adding formatting behavior.
