# Builds index.html from index.src.html: <!--@ch:NAME--> pastes chapters/NAME.html (a whole chapter section),
# then <!--@scene:NAME--> pastes scenes/NAME.html (a pinned scene), so chapter files may hold scene markers.
import pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
def paste(kind, folder):
    def sub(m):
        f = root / folder / f'{m.group(1)}.html'
        return f.read_text() if f.exists() else f'<!-- missing {kind} {m.group(1)} -->'
    return sub
src = (root / 'index.src.html').read_text()
src = re.sub(r'<!--@ch:([a-z]+)-->', paste('chapter', 'chapters'), src)
src = re.sub(r'<!--@scene:([a-z]+)-->', paste('scene', 'scenes'), src)
(root / 'index.html').write_text(src)
print('built index.html')
