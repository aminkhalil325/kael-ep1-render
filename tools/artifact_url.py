#!/usr/bin/env python3
"""Print the download URL of a named artifact from a run's artifacts listing.

    python3 tools/artifact_url.py arts.json episode1

arts.json is what the GitHub API returns for /actions/runs/<id>/artifacts.
"""
import json
import sys


def main():
    if len(sys.argv) < 3:
        print('usage: artifact_url.py <arts.json> <artifact name>')
        return 1
    data = json.load(open(sys.argv[1]))
    want = sys.argv[2]
    matches = [a for a in data.get('artifacts', []) if a.get('name') == want]
    if not matches:
        names = [a.get('name') for a in data.get('artifacts', [])]
        print(f'no artifact named {want} on that run; it has: {names}', file=sys.stderr)
        return 1
    print(matches[0]['archive_download_url'])
    return 0


if __name__ == '__main__':
    sys.exit(main())
