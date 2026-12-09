"""Serve a static build for parallel browser tests on the loopback interface."""

from argparse import ArgumentParser
from functools import partial
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class PreviewHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def list_directory(self, path):
        self.send_error(404)
        return None

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            return super().send_error(code, message, explain)

        error_page = Path(self.directory) / "404.html"
        if not error_page.is_file():
            return super().send_error(code, message, explain)

        body = error_page.read_bytes()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)
        return None


class PreviewServer(ThreadingHTTPServer):
    request_queue_size = 128


parser = ArgumentParser()
parser.add_argument("directory")
parser.add_argument("--port", type=int, default=4331)
args = parser.parse_args()
handler = partial(PreviewHandler, directory=args.directory)

with PreviewServer(("127.0.0.1", args.port), handler) as server:
    server.serve_forever()
