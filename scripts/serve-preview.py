"""Serve a static build for parallel browser tests on the loopback interface."""

from argparse import ArgumentParser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class PreviewHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"


class PreviewServer(ThreadingHTTPServer):
    request_queue_size = 128


parser = ArgumentParser()
parser.add_argument("directory")
parser.add_argument("--port", type=int, default=4331)
args = parser.parse_args()
handler = partial(PreviewHandler, directory=args.directory)

with PreviewServer(("127.0.0.1", args.port), handler) as server:
    server.serve_forever()
