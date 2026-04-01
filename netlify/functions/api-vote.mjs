import { createClient } from "@supabase/supabase-js";

export default async (req, context) => {
  const { id } = context.params;

  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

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

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  const choiceId = body.choice;
  if (!choiceId) {
    return Response.json(
      { error: "You didn't select a choice." },
      { status: 400 }
    );
  }

  // Verify the choice belongs to this question
  const { data: choice, error: fetchError } = await supabase
    .from("polls_choice")
    .select("id, votes, question_id")
    .eq("id", choiceId)
    .eq("question_id", id)
    .single();

  if (fetchError || !choice) {
    return Response.json(
      { error: "Selected choice does not exist." },
      { status: 404 }
    );
  }

  // Increment the vote count
  const { error: updateError } = await supabase
    .from("polls_choice")
    .update({ votes: choice.votes + 1 })
    .eq("id", choiceId);

  if (updateError) {
    return Response.json({ error: updateError.message }, { status: 500 });
  }

  return Response.json({ success: true, question_id: id });
};

export const config = {
  path: "/api/questions/:id/vote",
  method: "POST",
};
