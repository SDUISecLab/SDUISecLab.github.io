import json
from pathlib import Path


members_path = Path(__file__).resolve().parents[1] / 'public' / 'members.json'
data = json.loads(members_path.read_text(encoding='utf-8'))

# 已有 ID 用于个人页链接，只为缺少 ID 的新成员分配编号。
members = data['member']
next_id = max((member['id'] for member in members if member.get('id') is not None), default=0) + 1
updated = 0
for member in members:
    if member.get('id') is None:
        member['id'] = next_id
        next_id += 1
        updated += 1

if updated:
    members_path.write_text(json.dumps(data, ensure_ascii=False, indent='\t') + '\n', encoding='utf-8')
print(f'已为 {updated} 名新成员分配 ID。')
