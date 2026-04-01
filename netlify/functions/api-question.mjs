import { createClient } from "@supabase/supabase-js";

export default async (req, context) => {
  const { id } = context.params;

  const supabaseUrl = Netlify.env.get("SUPABASE_URL");
  const supabaseKey =
    Netlify.env.get("SUPABASE_ANON_KEY") ||
    Netlify.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !supabaseKey) {
    return Response.json(
      { error: "Supabase configuration missing" },
      { status: 500 }
    );
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  const { data: question, error: qError } = await supabase
    .from("polls_questions")
    .select("id, ques_txt, publ_time")
    .eq("id", id)
    .single();

  if (qError || !question) {
    return Response.json({ error: "Question not found" }, { status: 404 });
  }

  const { data: choices, error: cError } = await supabase
    .from("polls_choice")
    .select("id, choice_txt, votes")
    .eq("question_id", id);

  if (cError) {
    return Response.json({ error: cError.message }, { status: 500 });
  }

  return Response.json({ ...question, choices: choices || [] });
};

export const config = {
  path: "/api/questions/:id",
};
