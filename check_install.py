"""Offline smoke tests. Never call a live HA service or access /config."""
import os, subprocess, tempfile
from pathlib import Path
from zipfile import ZipFile
root=Path(__file__).resolve().parent
archive=root/'downloads/Puiko-Ultimat-1.0.0.zip'
for case in ('fresh','upgrade','corrupt','rollback','preflight'):
 with tempfile.TemporaryDirectory() as tmp:
    d=Path(tmp)
    (d/'configuration.yaml').write_text('default_config:')
    p=d/'custom_components/pikoultimateha'
    if case!='fresh':
        p.mkdir(parents=True)
        (p/'manifest.json').write_text('original')
    for exe,cmd in {'ha':'test "$*" = "core check" || exit 99\n[ "$CASE" != preflight ] || exit 1\nif [ "$CASE" = rollback ] && grep -q 1.0.0 custom_components/pikoultimateha/manifest.json; then exit 1; fi',
                    'curl':'cp "$ARCHIVE" "$4"\nif [ "$CASE" = corrupt ]; then echo bad >> "$4"; fi'}.items():
        (d/exe).write_text('#!/bin/sh\nset -e\n'+cmd+'\n')
        (d/exe).chmod(0o755)
    script=(root/'install-1.0.0.sh').read_text().replace('cd /config\n','cd "$TESTDIR"\n')
    assert 'cd "$TESTDIR"' in script
    proc=subprocess.run(['sh','-c',script],cwd=d,env=dict(os.environ,PATH=tmp+':/usr/bin:/bin',TESTDIR=tmp,ARCHIVE=str(archive),CASE=case),capture_output=True)
    if case in ('fresh','upgrade'):
        assert proc.returncode==0,proc
        with ZipFile(archive) as z:
            for name in z.namelist():
                if name.startswith('custom_components/'):assert (d/name).read_bytes()==z.read(name)
        if case=='upgrade':assert next(d.glob('.puiko-install.*/previous/manifest.json')).read_text()=='original'
    else:
        assert proc.returncode!=0 and (p/'manifest.json').read_text()=='original',proc
    assert (d/'configuration.yaml').read_text()=='default_config:'
    assert not (d/'.puiko-install-lock').exists()
    print(case,'OK')
