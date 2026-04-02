import os
import json
from fastapi import FastAPI, HTTPException
from dotenv import load_dotenv
from openai import OpenAI
from schemas import DesignRequest, DesignResponse
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

app = FastAPI(title="Fantick AI Design API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # В продакшене тут будет адрес сайта
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Настраиваем клиента для OpenRouter (или OpenAI)
client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY"),
)

SYSTEM_PROMPT = """
Ты — профессиональный UI-архитектор. Твоя задача: на основе описания бренда подобрать дизайн-токены.
Отвечай ТОЛЬКО в формате JSON.
Цвета в HEX. Шрифт только из Google Fonts (Inter, Lora, Roboto, Montserrat). 
Radius от 0 до 20.

Формат:
{
  "primary": "hex",
  "secondary": "hex",
  "bg": "hex",
  "text": "hex",
  "radius": int,
  "font": "string",
  "explanation": "краткое описание на русском"
}
"""

@app.post("/generate-style", response_model=DesignResponse)
def generate_style(request: DesignRequest):
    try:
        # 1. Формируем запрос к ИИ
        response = client.chat.completions.create(
            model="stepfun/step-3.5-flash:free", # Проверь точное имя на OpenRouter!
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": f"Бренд: {request.brand_name}. Описание: {request.description}"}
            ],
            # Некоторые бесплатные модели могут не поддерживать строгий json_object,
            # если выдаст ошибку — просто удали следующую строку.
            response_format={"type": "json_object"} 
        )

        # 2. Получаем текст ответа
        ai_content = response.choices[0].message.content
        
        # 3. Превращаем строку в Python-словарь
        design_data = json.loads(ai_content)
        
        return design_data

    except Exception as e:
        # Если что-то пошло не так (нет интернета, кончились деньги на ключе и т.д.)
        raise HTTPException(status_code=500, detail=str(e))