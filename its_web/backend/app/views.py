from rest_framework import viewsets
from .api.serializer import *
from .models import *


import json
import random
import time
from django.http import StreamingHttpResponse, JsonResponse



class OfficerViewSet(viewsets.ModelViewSet):
    queryset = OfficerManagement.objects.all()
    serializer_class = OfficerSerializer


def _generate_snapshot():
	# simple simulated violation counts — replace with real model queries
	return [
		{"name": "Speeding", "value": random.randint(80, 140), "color": "#ef4444"},
		{"name": "Red Light", "value": random.randint(50, 100), "color": "#f59e0b"},
		{"name": "Illegal Parking", "value": random.randint(30, 80), "color": "#10b981"},
		{"name": "DUI", "value": random.randint(10, 50), "color": "#6366f1"},
		{"name": "Signal Violation", "value": random.randint(5, 30), "color": "#06b6d4"},
	]


def sse_violations(request):
	"""Server-Sent Events endpoint that streams JSON snapshots periodically.

	This is a simple simulated stream for development. For production, tie this
	to real model updates or a pub/sub system.
	"""

	def event_stream():
		try:
			while True:
				snapshot = _generate_snapshot()
				payload = json.dumps({"type": "violations", "data": snapshot})
				# SSE format: data: <payload>\n\n
				yield f"data: {payload}\n\n"
				time.sleep(2)
		except GeneratorExit:
			return

	response = StreamingHttpResponse(event_stream(), content_type='text/event-stream')
	response['Cache-Control'] = 'no-cache'
	response['X-Accel-Buffering'] = 'no'
	response['Access-Control-Allow-Origin'] = '*'
	return response


def api_violations(request):
	"""Simple snapshot API returning current violation counts."""
	snapshot = _generate_snapshot()
	return JsonResponse({"type": "violations", "data": snapshot})
