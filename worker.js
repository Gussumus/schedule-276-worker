export default {
  async fetch(request, env) {
    const imageUrl =
      "https://spo35-vsk.gosuslugi.ru/netcat_files/userfiles/Raspesanie/021226/3_dekabrya_PSSZ1-chetverg.jpg";

    try {
      const result = await env.AI.run(
        "@cf/moondream/moondream3.1-9B-A2B",
        {
          task: "query",
          image: imageUrl,
          question:
            "Найди расписание группы 276. Прочитай время занятий и названия предметов. Не придумывай данные. Если информация не видна, так и напиши."
        }
      );

      return Response.json({
        success: true,
        result: result
      });
    } catch (error) {
      return Response.json(
        {
          success: false,
          error: String(error)
        },
        { status: 500 }
      );
    }
  }
};
