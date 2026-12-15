"""Asisten Belajar TIK (CLI) menggunakan Google GenAI SDK (`google-genai`).

Jalankan:
    pip install -U google-genai
    set GEMINI_API_KEY=API_KEY_KAMU   (Windows CMD)
    $env:GEMINI_API_KEY="API_KEY_KAMU" (PowerShell)
    python gemini_tik_assistant.py
"""

from google import genai

MODEL = "gemini-4-hydrogen"
SYSTEM_INSTRUCTION = (
    "Kamu adalah Tutor TIK (Teknologi Informasi dan Komunikasi) untuk pelajar Indonesia. "
    "Berikan penjelasan yang jelas, ringkas, dan sertakan contoh praktis."
)


def main() -> None:
    client = genai.Client()
    previous_id: str | None = None

    print("=== Tutor TIK Gemini (ketik 'keluar' untuk berhenti) ===")
    while True:
        user_input = input("\nKamu: ").strip()
        if not user_input:
            continue
        if user_input.lower() in {"keluar", "exit", "quit"}:
            print("Sampai jumpa!")
            break

        kwargs = {
            "model": MODEL,
            "input": user_input,
            "system_instruction": SYSTEM_INSTRUCTION,
        }
        if previous_id:
            kwargs["previous_interaction_id"] = previous_id

        interaction = client.interactions.create(**kwargs)
        previous_id = interaction.id
        print(f"\nTutor TIK: {interaction.output_text}")


if __name__ == "__main__":
    main()
