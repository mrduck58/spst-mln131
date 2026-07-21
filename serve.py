# -*- coding: utf-8 -*-
"""Dev server: http.server + Cache-Control no-store (tranh cache module ES khi dev)"""
import http.server
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8322

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, must-revalidate')
        self.send_header('Expires', '0')
        super().end_headers()

if __name__ == '__main__':
    http.server.ThreadingHTTPServer(('127.0.0.1', PORT), NoCacheHandler).serve_forever()
