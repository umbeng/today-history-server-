import "dotenv/config";
import express from "express";
import OpenAI from "openai";
const app = express();
const port = 3000;
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});


app.get("/", (req, res) => {
  res.send("Server is running");
});


app.get("/today-history", async (req, res) => {
  try {
    const prompt = `
“오늘의 역사” 실행 규칙

(1) 사용자가 “오늘의 역사”라고 말하면, 첫 줄을 (한국 시간 기준 해당 날짜) + “오늘의 역사” 형식으로 작성한다.
(2) 해당 날짜에 실제로 일어난 단 하나의 역사 사건만 선정하여 설명한다.
(3) 설명은 고3 수준의 깊이로 작성하며 존댓말을 사용하고, 이모티콘·목차·말장난을 사용하지 않는다.
(4) 반드시 실제 존재하는 학술 논문 1편 이상을 참고한다.
(5) 본문 마지막 줄에 “참고: https://” 형식의 논문 링크를 포함한다.
(6) 복사·붙여넣기용 순수 글 형태로 작성한다.
(7) 날짜 기준은 한국 표준시(KST)로 한다.
`;

    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: "당신은 역사 연구자입니다." },
        { role: "user", content: prompt }
      ]
    });

    res.send(completion.choices[0].message.content);
  } catch (error) {
    console.error(error);
    res.status(500).send("오늘의 역사 생성 중 오류 발생");
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
