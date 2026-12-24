# 본문 대응: black-box 절(도구 정의 세 칸)과 argument-generation-and-invocation 절(strict의 한계).
# 이 글의 사례용으로 직접 구성한 정의이며, 필드 이름(name·description·strict·input_schema)은 Claude 공식 문서의 형식을 따른다.
edit_file = {
    "name": "edit_file",  # 칸 1: 이름. 내 앱이 이 이름으로 실행할 함수를 찾는다
    "description": (  # 칸 2: 설명. 모델이 도구를 고르는 유일한 근거라 프롬프트처럼 쓴다
        "Replace one exact block of text in an existing file. "
        "Use it only after read_file has shown the current content. "
        "Do not use it to create files or to search for text. "
        "old_text must match the file exactly once; otherwise the call fails and the error says why."
    ),
    "strict": True,  # 켜면 입력이 아래 스키마의 모양을 벗어나지 않게 서버가 강제한다
    "input_schema": {  # 칸 3: 입력 스키마
        "type": "object",
        "properties": {
            "path": {"type": "string", "description": "Path from the repository root, e.g. src/cart.py"},
            "old_text": {"type": "string", "description": "Exact text to replace; copy it from read_file output"},
            "new_text": {"type": "string", "description": "Text that takes its place"},
        },
        "required": ["path", "old_text", "new_text"],  # 빠뜨리면 안 되는 칸. 인자 누락을 막는 자리
        "additionalProperties": False,  # 정의에 없는 칸을 못 쓰게 한다. strict를 쓰려면 필요하다
    },
}
