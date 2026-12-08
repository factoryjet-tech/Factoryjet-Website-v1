"""Local review only. Maps extensionless static routes to exported HTML."""
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit,unquote
import os
os.chdir(Path(__file__).resolve().parents[1]/'out')
class Preview(SimpleHTTPRequestHandler):
 def do_GET(self):
  route=unquote(urlsplit(self.path).path)
  if not Path('.'+route).is_file() and Path('.'+route+'.html').is_file():self.path=route+'.html'
  super().do_GET()
 def log_message(self,*args):pass
print('Canada preview http://127.0.0.1:8784',flush=True)
ThreadingHTTPServer(('127.0.0.1',8784),Preview).serve_forever()
