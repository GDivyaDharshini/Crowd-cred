import sys
import os
import types

_this_dir = os.path.dirname(os.path.abspath(__file__))
_parent_dir = os.path.dirname(_this_dir)

if os.path.isdir(os.path.join(_parent_dir, 'backend')):
    # Local dev: project root is parent, 'backend' package exists there
    sys.path.insert(0, _parent_dir)
else:
    # Vercel: root dir is backend/, so THIS dir IS the backend package
    sys.path.insert(0, _this_dir)
    _pkg = types.ModuleType('backend')
    _pkg.__path__ = [_this_dir]
    _pkg.__package__ = 'backend'
    sys.modules['backend'] = _pkg

from backend.app import create_app

app = create_app()
