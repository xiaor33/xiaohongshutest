from datetime import datetime
from pathlib import Path

from openpyxl import load_workbook


path = Path(__file__).parents[1] / "data" / "小红书笔记数据台账.xlsx"
collected_at = datetime(2026, 6, 22, 10, 46)

own_data = {
    "5道题，看你该换工作，还是换一种活法": [252, 35, 1, 0, 1],
    "5道题，看看你适不适合现在辞职": [7633, 1709, 36, 10, 10],
    "5道题，测出工作在耗你什么": [240, 49, 2, 1, 1],
    "5道题，看你为什么总想辞职": [124, 30, 2, 0, 0],
}

benchmark_data = {
    "离职念头背后，你真正想结束的是什么？": [
        "3天前",
        391,
        191,
        4564,
        "https://www.xiaohongshu.com/explore/6a3400dd0000000011018d96",
        "公开笔记详情；数据已复核",
    ],
    "该留大城市还是回老家？测一测": [
        "未公开",
        7,
        "未公开",
        "未公开",
        "未获得公开链接",
        "公开主页仅展示点赞数",
    ],
    "你更适合上班，还是自己干？": [
        "未公开",
        5,
        "未公开",
        "未公开",
        "未获得公开链接",
        "公开主页仅展示点赞数",
    ],
    "换工作还是换活法，你该怎么选？": [
        "未公开",
        3,
        "未公开",
        "未公开",
        "未获得公开链接",
        "公开主页仅展示点赞数",
    ],
}

wb = load_workbook(path)

own = wb["自有笔记"]
for row in range(2, own.max_row + 1):
    title = own.cell(row, 2).value
    if title in own_data:
        for col, value in zip(range(4, 9), own_data[title]):
            own.cell(row, col).value = value
        own.cell(row, 9).value = collected_at

benchmark = wb["对标笔记"]
for row in range(2, benchmark.max_row + 1):
    title = benchmark.cell(row, 3).value
    if title in benchmark_data:
        values = benchmark_data[title]
        for col, value in zip(range(4, 10), values):
            benchmark.cell(row, col).value = value
        benchmark.cell(row, 10).value = collected_at

account = wb["对标账号"]
account["C2"] = "浙江杭州"
account["H2"] = collected_at

notes = wb["采集说明"]
notes["B4"] = "其余三篇公开主页仅展示点赞数；发布时间、收藏、评论和真实详情链接均明确标记为未公开或未获得。"
notes["B5"] = collected_at

try:
    wb.save(path)
    output = path
except PermissionError:
    output = path.with_name("小红书笔记数据台账-已补全.xlsx")
    wb.save(output)
print(output)
