# Integration rules

- Mount the existing route-aware Meta Pixel component inside BrowserRouter, once per app; its location hook requires router context and supplies page-view tracking.
- Keep preview integration regression tests importing the real App; this detects syntax failures in reachable modules and loss of the existing tracking flow.