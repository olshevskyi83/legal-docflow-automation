from datetime import date


def render_template(content: str, context: dict) -> str:
    rendered = content
    merged_context = {"today": str(date.today()), **context}
    for key, value in merged_context.items():
        rendered = rendered.replace(f"{{{{{key}}}}}", str(value or ""))
    return rendered
