export namespace Protection_pss {
  export type Option<T extends keyof typeof options> = keyof (typeof options)[T]
  // Form id: a52hN5iiCW73mxqqfmEAfp
  export interface T {
    start: string
    end: string
    // introduction/date [date] Date
    date: Date | undefined
    // introduction/staff_to_insert_their_DRC_office [select_one] DRC office
    staff_to_insert_their_DRC_office: undefined | Option<'staff_to_insert_their_DRC_office'>
    // introduction/staff_code [select_one] Staff code (facilitator)
    staff_code: undefined | Option<'staff_code_001'>
    // introduction/staff_code_001 [select_one] Staff code (facilitator)
    staff_code_001: undefined | Option<'staff_code_001'>
    // introduction/project [select_one] Project code
    project: undefined | Option<'project'>
    // introduction/ben_det_oblast [select_one] Select oblast
    ben_det_oblast: undefined | Option<'ben_det_oblast'>
    // introduction/ben_det_raion [select_one] Select raion
    ben_det_raion: undefined | string
    // introduction/ben_det_hromada [select_one] Select hromada
    ben_det_hromada: undefined | string
    // introduction/ben_det_hromada_001 [select_one_from_file] Specify settlement/village/city neighborhood
    ben_det_hromada_001: string
    // introduction/location [select_one] Location
    location: undefined | Option<'location'>
    // introduction/location_other [text] If "Other", please specify
    location_other: string | undefined
    // gi/activity [select_one] Which activity have you conducted?
    activity: undefined | Option<'activity'>
    // gi/activity_other [text] If "Other", please specify
    activity_other: string | undefined
    // gi/topic_session [select_one] Topic of Session
    topic_session: undefined | Option<'topic_session'>
    // gi/topic_session_other [text] If "Other", please specify
    topic_session_other: string | undefined
    // gi/cycle_code [text] Group code
    cycle_code: string | undefined
    // gi/activity_other_001 [select_one] What is this session?
    activity_other_001: undefined | Option<'activity_other_001'>
    // gi/new_ben [select_one] Are they new beneficiaries?
    new_ben: undefined | Option<'new_ben'>
    // gi/new_ben_no [integer] Session number
    new_ben_no: number | undefined
    // gi/cycle_type [select_one] Cycle duration
    cycle_type: undefined | Option<'cycle_type'>
    // gi/cycle_finished_at [date] Cycle finish date
    cycle_finished_at: Date | undefined
    // gi/group_relevant_issues [select_multiple] The group identified that the most relevant issues in the community are those related to stigmatization (stereotypes, prejudice, discrimination) affecting the following groups/topics:
    group_relevant_issues: undefined | Option<'group_relevant_issues'>[]
    // gi/group_relevant_issues_other [text] If "Other", please specify
    group_relevant_issues_other: string | undefined
    // gi/brief_description [text] Brief description of the event
    brief_description: string | undefined
    // gi/duration_stay_location [text] Approximate duration of stay at the location
    duration_stay_location: string | undefined
    // gi/time_elapsed_incident [text] How much time elapsed between the incident and the DRC team's arrival at the location
    time_elapsed_incident: string | undefined
    // gi/numb_part [integer] Number of participants
    numb_part: number | undefined
    // gi/participant_code [text] Participant code
    participant_code: string | undefined
    cal_invidual_session: string
    // gi/hh_char_hh_det [begin_repeat] Participant
    hh_char_hh_det:
      | {
          code_beneficiary: string | undefined
          code_ben_criss: string | undefined | undefined
          hh_char_hh_name: string | undefined | undefined
          hh_char_hh_new_ben: undefined | Option<'complete_testing'> | undefined
          hh_char_hh_det_gender: undefined | Option<'hh_char_hh_det_gender'> | undefined
          hh_char_date_birth: Date | undefined | undefined
          hh_char_hh_det_age: number | undefined | undefined
          hh_char_hh_det_status: undefined | Option<'hh_char_hh_det_status'> | undefined
          hh_char_civ_stat: undefined | Option<'hh_char_civ_stat'> | undefined
          hh_char_hh_session: undefined | Option<'hh_char_hh_session'>[] | undefined
          hh_char_hh_session_helpful: undefined | Option<'hh_char_hh_influence_understanding'> | undefined
          hh_char_hh_informed_after: undefined | Option<'hh_char_hh_influence_understanding'> | undefined
          hh_char_hh_different_perspective: undefined | Option<'hh_char_hh_influence_understanding'> | undefined
          hh_char_hh_influence_understanding: undefined | Option<'hh_char_hh_influence_understanding'> | undefined
          hh_char_hh_comments: string | undefined | undefined
          cpss_how_identified: undefined | Option<'cpss_how_identified'> | undefined
          cpss_how_identified_other: string | undefined | undefined
          cpss_presenting_concern: undefined | Option<'cpss_presenting_concern'> | undefined
          cpss_presenting_concern_other: string | undefined | undefined
          cpss_duration: undefined | Option<'cpss_duration'> | undefined
          calc_session_comp: string | undefined
        }[]
      | undefined
    // gi/calc_sum_session_comp [calculate] Number of people who attended 60% of the sessions
    calc_sum_session_comp: string
    // gi/individual_session/date_first_consultation [date] Date of first consultation:
    date_first_consultation: Date | undefined
    // gi/individual_session/from [select_one] From
    from: undefined | Option<'from'>
    // gi/individual_session/from_other [text] If "Other", please specify
    from_other: string | undefined
    // gi/individual_session/distress_factors [select_multiple] Distress factors
    distress_factors: undefined | Option<'distress_factors'>[]
    // gi/individual_session/distress_factors_other [text] If "Other", please specify
    distress_factors_other: string | undefined
    // gi/individual_session/main_distress_factor [text] Main distress factor from the perspective of the person of concern
    main_distress_factor: string | undefined
    // gi/individual_session/main_presented_symptoms [select_multiple] Main cluster of presented symptoms
    main_presented_symptoms: undefined | Option<'main_presented_symptoms'>[]
    // gi/individual_session/main_presented_symptoms_other [text] If "Other", please specify
    main_presented_symptoms_other: string | undefined
    // gi/individual_session/psychiatry_history [select_one] Psychiatry History :
    psychiatry_history: undefined | Option<'psychiatry_history'>
    // gi/individual_session/diagnosed [text] Diagnosed specify:
    diagnosed: string | undefined
    // gi/individual_session/medical_treatment [select_one] Medical treatment:
    medical_treatment: undefined | Option<'medical_treatment'>
    // gi/individual_session/date_session1 [date] Session 1
    date_session1: Date | undefined
    // gi/individual_session/date_session2 [date] Session 2
    date_session2: Date | undefined
    // gi/individual_session/date_session3 [date] Session 3
    date_session3: Date | undefined
    // gi/individual_session/date_session4 [date] Session 4
    date_session4: Date | undefined
    // gi/individual_session/date_session5 [date] Session 5
    date_session5: Date | undefined
    // gi/individual_session/date_session6 [date] Session 6
    date_session6: Date | undefined
    // gi/individual_session/date_session7 [date] Session 7
    date_session7: Date | undefined
    // gi/individual_session/date_session8 [date] Session 8
    date_session8: Date | undefined
    // gi/individual_session/psychological_distress_pre [text] Psychological distress
    psychological_distress_pre: string | undefined
    // gi/individual_session/psychological_distress_post [text] Psychological distress
    psychological_distress_post: string | undefined
    // gi/individual_session/psychosocial_coping_pre [text] Psychosocial Coping
    psychosocial_coping_pre: string | undefined
    // gi/individual_session/psychosocial_coping_post [text] Psychosocial Coping
    psychosocial_coping_post: string | undefined
    // gi/individual_session/not_cluster_symptoms [note] **Improvement according to distress in the last follow up**
    not_cluster_symptoms: string
    // gi/individual_session/beneficiary_perspective [text] Beneficiary perspective
    beneficiary_perspective: string | undefined
    // gi/individual_session/mhpss_practitioners [text] MHPSS practitioners/psychologist perspective
    mhpss_practitioners: string | undefined
    // gi/individual_session/status_case [select_one] Status
    status_case: undefined | Option<'status_case'>
    // gi/individual_session/date_closure [date] Date of closure
    date_closure: Date | undefined
    // gi/individual_session/reason_closure [select_one] Reason for closure
    reason_closure: undefined | Option<'reason_closure'>
    // gi/individual_session/reason_closure_other [text] If "Other", please specify
    reason_closure_other: string | undefined
    // gi/individual_session/improvement_condition [select_one] Did the beneficiary report an improvement in their condition (or achievement of the goal of the appeal)?
    improvement_condition: undefined | Option<'complete_testing'>
    // gi/individual_session/supervision [select_one] Supervision
    supervision: undefined | Option<'complete_testing'>
    // gi/individual_session/referred [select_one] Referred to
    referred: undefined | Option<'referred'>
    // gi/individual_session/referred_other [text] If "Other", please specify
    referred_other: string | undefined
    // gi/top_type_act [text] Topic/Type of activity
    top_type_act: string | undefined
    // gi/comments [text] Comments
    comments: string | undefined
    // barriers_participation/not_questions_difficulties [note] **The next questions ask about difficulties you may have doing certain activities because of a health problem.**
    not_questions_difficulties: string
    // barriers_participation/difficulty [select_one] Detail
    difficulty: undefined | Option<'difficulty_usual_language'>
    // barriers_participation/difficulty_seeing [select_one] Do you have difficulty seeing, even if wearing glasses?
    difficulty_seeing: undefined | Option<'difficulty_usual_language'>
    // barriers_participation/difficulty_hearing [select_one] Do you  have difficulty hearing, even if using a hearing aid?
    difficulty_hearing: undefined | Option<'difficulty_usual_language'>
    // barriers_participation/difficulty_walking [select_one] Do you  have difficulty walking or climbing steps?
    difficulty_walking: undefined | Option<'difficulty_usual_language'>
    // barriers_participation/difficulty_remembering [select_one] Do you have difficulty remembering or concentrating?
    difficulty_remembering: undefined | Option<'difficulty_usual_language'>
    // barriers_participation/difficulty_washing [select_one] Do you  have difficulty (with self-care such as) washing all over or dressing?
    difficulty_washing: undefined | Option<'difficulty_usual_language'>
    // barriers_participation/difficulty_usual_language [select_one] Using your usual (customary) language, do you have difficulty communicating, for example understanding or being understood by others?
    difficulty_usual_language: undefined | Option<'difficulty_usual_language'>
    // barriers_participation/disability_status [select_one] Disability Status (staff only):
    disability_status: undefined | Option<'complete_testing'>
    // barriers_participation/registered_person_disability [select_one] Are you registered as a person with disability with the Government of Ukraine?
    registered_person_disability: undefined | Option<'complete_testing'>
    // complete_testing [select_one] Was the test completed?
    complete_testing: undefined | Option<'complete_testing'>
    // type_testing [select_multiple] What type of test was completed?
    type_testing: undefined | Option<'type_testing'>[]
    // pre_test/forms_complete_pre [select_multiple] Which forms to complete?
    forms_complete_pre: undefined | Option<'forms_complete_post'>[]
    // pre_test/self_assessment_pre [integer] Self-assessment of emotional state
    self_assessment_pre: number | undefined
    // pre_test/not_psychological_distress_pre [note] **Psychological distress**
    not_psychological_distress_pre: string
    // pre_test/feel_sad_pre [select_one] 1. I feel sad
    feel_sad_pre: undefined | Option<'interesting_things_post'>
    // pre_test/think_problems_pre [select_one] 2. I think too much about my problems
    think_problems_pre: undefined | Option<'interesting_things_post'>
    // pre_test/trouble_sleeping_pre [select_one] 3. I have trouble sleeping
    trouble_sleeping_pre: undefined | Option<'interesting_things_post'>
    // pre_test/cannot_concentrate_pre [select_one] 4. I cannot concentrate
    cannot_concentrate_pre: undefined | Option<'interesting_things_post'>
    // pre_test/worried_future_pre [select_one] 5. I am worried about the future
    worried_future_pre: undefined | Option<'interesting_things_post'>
    // pre_test/irritated_easily_pre [select_one] 6. I get irritated very easily
    irritated_easily_pre: undefined | Option<'interesting_things_post'>
    // pre_test/overwhelmed_life_pre [select_one] 7. I feel overwhelmed in my daily life
    overwhelmed_life_pre: undefined | Option<'interesting_things_post'>
    // pre_test/feel_anxious_pre [select_one] 8. I feel anxious (rapid heartbeat, rapid breathing, sweating)
    feel_anxious_pre: undefined | Option<'interesting_things_post'>
    // pre_test/feel_tired_pre [select_one] 9. I feel tired and unmotivated
    feel_tired_pre: undefined | Option<'interesting_things_post'>
    // pre_test/feel_hopeless_pre [select_one] 10. I feel hopeless
    feel_hopeless_pre: undefined | Option<'interesting_things_post'>
    // pre_test/feel_afraid_pre [select_one] 11. I feel afraid
    feel_afraid_pre: undefined | Option<'interesting_things_post'>
    // pre_test/feel_worthless_pre [select_one] 12. I feel worthless
    feel_worthless_pre: undefined | Option<'interesting_things_post'>
    // pre_test/life_no_value_pre [select_one] 13. I feel that my life has no value
    life_no_value_pre: undefined | Option<'interesting_things_post'>
    // pre_test/not_psycosocial_coping_pre [note] **Psycosocial Coping**
    not_psycosocial_coping_pre: string
    // pre_test/people_support_pre [select_one] 1. I have people who will support me in difficult times
    people_support_pre: undefined | Option<'interesting_things_post'>
    // pre_test/past_experiences_pre [select_one] 2. My past experiences help me overcome difficulties in the present
    past_experiences_pre: undefined | Option<'interesting_things_post'>
    // pre_test/hope_future_pre [select_one] 3. I have hope for the future
    hope_future_pre: undefined | Option<'interesting_things_post'>
    // pre_test/believe_things_pre [select_one] 4. I believe that good things can happen in my life
    believe_things_pre: undefined | Option<'interesting_things_post'>
    // pre_test/life_worth_pre [select_one] 5. I believe that my life is worth living
    life_worth_pre: undefined | Option<'interesting_things_post'>
    // pre_test/ask_support_pre [select_one] 6. I am able to ask for support when I need it
    ask_support_pre: undefined | Option<'interesting_things_post'>
    // pre_test/connected_people_pre [select_one] 7. I feel connected to the people around me
    connected_people_pre: undefined | Option<'interesting_things_post'>
    // pre_test/difficult_moments_pre [select_one] 8. When difficult moments arise, I know that everything will work out
    difficult_moments_pre: undefined | Option<'interesting_things_post'>
    // pre_test/faith_hope_pre [select_one] 9. I have faith that gives me hope for the best
    faith_hope_pre: undefined | Option<'interesting_things_post'>
    // pre_test/difficult_situations_pre [select_one] 10. In difficult situations, I often find reasons to move forward
    difficult_situations_pre: undefined | Option<'interesting_things_post'>
    // pre_test/overcoming_difficulties_pre [select_one] 11. I am capable of overcoming difficulties in life
    overcoming_difficulties_pre: undefined | Option<'interesting_things_post'>
    // pre_test/influence_wellbeing_pre [select_one] 12. I can influence my well-being
    influence_wellbeing_pre: undefined | Option<'interesting_things_post'>
    // pre_test/life_purpose_pre [select_one] 13. I feel that my life has a purpose
    life_purpose_pre: undefined | Option<'interesting_things_post'>
    // pre_test/share_experiences_pre [select_one] 14. I have people with whom I can share my experiences
    share_experiences_pre: undefined | Option<'interesting_things_post'>
    // pre_test/goals_life_pre [select_one] 15. I have goals and dreams in my life
    goals_life_pre: undefined | Option<'interesting_things_post'>
    // pre_test/skills_cope_pre [select_one] 16. I have the skills to cope with difficulties in life
    skills_cope_pre: undefined | Option<'interesting_things_post'>
    // pre_test/meaning_life_pre [select_one] 17. I find meaning in my daily life
    meaning_life_pre: undefined | Option<'interesting_things_post'>
    // pre_test/not_who5_pre [note] **WHO 5**
    not_who5_pre: string
    // pre_test/good_mood_pre [select_one] 1. I felt energetic and was in a good mood.
    good_mood_pre: undefined | Option<'interesting_things_post'>
    // pre_test/felt_calm_pre [select_one] 2. I felt calm and relaxed
    felt_calm_pre: undefined | Option<'interesting_things_post'>
    // pre_test/active_energy_pre [select_one] 3. I felt active and full of energy
    active_energy_pre: undefined | Option<'interesting_things_post'>
    // pre_test/feeling_refreshed_pre [select_one] 4. I woke up feeling refreshed and rested
    feeling_refreshed_pre: undefined | Option<'interesting_things_post'>
    // pre_test/interesting_things_pre [select_one] 5. I felt that my daily life was filled with interesting things
    interesting_things_pre: undefined | Option<'interesting_things_post'>
    // post_test/forms_complete_post [select_multiple] Which forms to complete?
    forms_complete_post: undefined | Option<'forms_complete_post'>[]
    // post_test/self_assessment_post [integer] Self-assessment of emotional state
    self_assessment_post: number | undefined
    // post_test/not_psychological_distress_post [note] **Psychological distress**
    not_psychological_distress_post: string
    // post_test/feel_sad_post [select_one] 1. I feel sad
    feel_sad_post: undefined | Option<'interesting_things_post'>
    // post_test/think_problems_post [select_one] 2. I think too much about my problems
    think_problems_post: undefined | Option<'interesting_things_post'>
    // post_test/trouble_sleeping_post [select_one] 3. I have trouble sleeping
    trouble_sleeping_post: undefined | Option<'interesting_things_post'>
    // post_test/cannot_concentrate_post [select_one] 4. I cannot concentrate
    cannot_concentrate_post: undefined | Option<'interesting_things_post'>
    // post_test/worried_future_post [select_one] 5. I am worried about the future
    worried_future_post: undefined | Option<'interesting_things_post'>
    // post_test/irritated_easily_post [select_one] 6. I get irritated very easily
    irritated_easily_post: undefined | Option<'interesting_things_post'>
    // post_test/overwhelmed_life_post [select_one] 7. I feel overwhelmed in my daily life
    overwhelmed_life_post: undefined | Option<'interesting_things_post'>
    // post_test/feel_anxious_post [select_one] 8. I feel anxious (rapid heartbeat, rapid breathing, sweating)
    feel_anxious_post: undefined | Option<'interesting_things_post'>
    // post_test/feel_tired_post [select_one] 9. I feel tired and unmotivated
    feel_tired_post: undefined | Option<'interesting_things_post'>
    // post_test/feel_hopeless_post [select_one] 10. I feel hopeless
    feel_hopeless_post: undefined | Option<'interesting_things_post'>
    // post_test/feel_afraid_post [select_one] 11. I feel afraid
    feel_afraid_post: undefined | Option<'interesting_things_post'>
    // post_test/feel_worthless_post [select_one] 12. I feel worthless
    feel_worthless_post: undefined | Option<'interesting_things_post'>
    // post_test/life_no_value_post [select_one] 13. I feel that my life has no value
    life_no_value_post: undefined | Option<'interesting_things_post'>
    // post_test/not_psycosocial_coping_post [note] **Psycosocial Coping**
    not_psycosocial_coping_post: string
    // post_test/people_support_post [select_one] 1. I have people who will support me in difficult times
    people_support_post: undefined | Option<'interesting_things_post'>
    // post_test/past_experiences_post [select_one] 2. My past experiences help me overcome difficulties in the present
    past_experiences_post: undefined | Option<'interesting_things_post'>
    // post_test/hope_future_post [select_one] 3. I have hope for the future
    hope_future_post: undefined | Option<'interesting_things_post'>
    // post_test/believe_things_post [select_one] 4. I believe that good things can happen in my life
    believe_things_post: undefined | Option<'interesting_things_post'>
    // post_test/life_worth_post [select_one] 5. I believe that my life is worth living
    life_worth_post: undefined | Option<'interesting_things_post'>
    // post_test/ask_support_post [select_one] 6. I am able to ask for support when I need it
    ask_support_post: undefined | Option<'interesting_things_post'>
    // post_test/connected_people_post [select_one] 7. I feel connected to the people around me
    connected_people_post: undefined | Option<'interesting_things_post'>
    // post_test/difficult_moments_post [select_one] 8. When difficult moments arise, I know that everything will work out
    difficult_moments_post: undefined | Option<'interesting_things_post'>
    // post_test/faith_hope_post [select_one] 9. I have faith that gives me hope for the best
    faith_hope_post: undefined | Option<'interesting_things_post'>
    // post_test/difficult_situations_post [select_one] 10. In difficult situations, I often find reasons to move forward
    difficult_situations_post: undefined | Option<'interesting_things_post'>
    // post_test/overcoming_difficulties_post [select_one] 11. I am capable of overcoming difficulties in life
    overcoming_difficulties_post: undefined | Option<'interesting_things_post'>
    // post_test/influence_wellbeing_post [select_one] 12. I can influence my well-being
    influence_wellbeing_post: undefined | Option<'interesting_things_post'>
    // post_test/life_purpose_post [select_one] 13. I feel that my life has a purpose
    life_purpose_post: undefined | Option<'interesting_things_post'>
    // post_test/share_experiences_post [select_one] 14. I have people with whom I can share my experiences
    share_experiences_post: undefined | Option<'interesting_things_post'>
    // post_test/goals_life_post [select_one] 15. I have goals and dreams in my life
    goals_life_post: undefined | Option<'interesting_things_post'>
    // post_test/skills_cope_post [select_one] 16. I have the skills to cope with difficulties in life
    skills_cope_post: undefined | Option<'interesting_things_post'>
    // post_test/meaning_life_post [select_one] 17. I find meaning in my daily life
    meaning_life_post: undefined | Option<'interesting_things_post'>
    // post_test/not_who5_post [note] **WHO 5**
    not_who5_post: string
    // post_test/good_mood_post [select_one] 1. I felt energetic and was in a good mood.
    good_mood_post: undefined | Option<'interesting_things_post'>
    // post_test/felt_calm_post [select_one] 2. I felt calm and relaxed
    felt_calm_post: undefined | Option<'interesting_things_post'>
    // post_test/active_energy_post [select_one] 3. I felt active and full of energy
    active_energy_post: undefined | Option<'interesting_things_post'>
    // post_test/feeling_refreshed_post [select_one] 4. I woke up feeling refreshed and rested
    feeling_refreshed_post: undefined | Option<'interesting_things_post'>
    // post_test/interesting_things_post [select_one] 5. I felt that my daily life was filled with interesting things
    interesting_things_post: undefined | Option<'interesting_things_post'>
    // gr_cal_pre [note] PRE-Test
    gr_cal_pre: string
    // psychological_distress_pre_001 [note] PSYCHOLOGICAL DISTRESS
    psychological_distress_pre_001: string
    // cal_feel_sad_pre [calculate] 1
    cal_feel_sad_pre: string
    // cal_think_problems_pre [calculate] 2
    cal_think_problems_pre: string
    // cal_trouble_sleeping_pre [calculate] 3
    cal_trouble_sleeping_pre: string
    // cal_cannot_concentrate_pre [calculate] 4
    cal_cannot_concentrate_pre: string
    // cal_worried_future_pre [calculate] 5
    cal_worried_future_pre: string
    // cal_irritated_easily_pre [calculate] 6
    cal_irritated_easily_pre: string
    // cal_overwhelmed_life_pre [calculate] 7
    cal_overwhelmed_life_pre: string
    // cal_feel_anxious_pre [calculate] 8
    cal_feel_anxious_pre: string
    // cal_feel_tired_pre [calculate] 9
    cal_feel_tired_pre: string
    // cal_feel_hopeless_pre [calculate] 10
    cal_feel_hopeless_pre: string
    // cal_feel_afraid_pre [calculate] 11
    cal_feel_afraid_pre: string
    // cal_feel_worthless_pre [calculate] 12
    cal_feel_worthless_pre: string
    // cal_life_no_value_pre [calculate] 13
    cal_life_no_value_pre: string
    // resilience_pre [note] RESILIENCE
    resilience_pre: string
    // cal_people_support_pre [calculate] 1
    cal_people_support_pre: string
    // cal_past_experiences_pre [calculate] 2
    cal_past_experiences_pre: string
    // cal_hope_future_pre [calculate] 3
    cal_hope_future_pre: string
    // cal_believe_things_pre [calculate] 4
    cal_believe_things_pre: string
    // cal_life_worth_pre [calculate] 5
    cal_life_worth_pre: string
    // cal_ask_support_pre [calculate] 6
    cal_ask_support_pre: string
    // cal_connected_people_pre [calculate] 7
    cal_connected_people_pre: string
    // cal_difficult_moments_pre [calculate] 8
    cal_difficult_moments_pre: string
    // cal_faith_hope_pre [calculate] 9
    cal_faith_hope_pre: string
    // cal_difficult_situations_pre [calculate] 10
    cal_difficult_situations_pre: string
    // cal_overcoming_difficulties_pre [calculate] 11
    cal_overcoming_difficulties_pre: string
    // cal_influence_wellbeing_pre [calculate] 12
    cal_influence_wellbeing_pre: string
    // cal_life_purpose_pre [calculate] 13
    cal_life_purpose_pre: string
    // cal_share_experiences_pre [calculate] 14
    cal_share_experiences_pre: string
    // cal_goals_life_pre [calculate] 15
    cal_goals_life_pre: string
    // cal_skills_cope_pre [calculate] 16
    cal_skills_cope_pre: string
    // cal_meaning_life_pre [calculate] 17
    cal_meaning_life_pre: string
    // who_pre [note] WHO 5 Pre-Test
    who_pre: string
    // cal_good_mood_pre [calculate] 1
    cal_good_mood_pre: string
    // cal_felt_calm_pre [calculate] 2
    cal_felt_calm_pre: string
    // cal_active_energy_pre [calculate] 3
    cal_active_energy_pre: string
    // cal_feeling_refreshed_pre [calculate] 4
    cal_feeling_refreshed_pre: string
    // cal_interesting_things_pre [calculate] 5
    cal_interesting_things_pre: string
    // gr_cal_post [note] POST-Test
    gr_cal_post: string
    // psychological_distress_post_001 [note] PSYCHOLOGICAL DISTRESS
    psychological_distress_post_001: string
    // cal_feel_sad_post [calculate] 1
    cal_feel_sad_post: string
    // cal_think_problems_post [calculate] 2
    cal_think_problems_post: string
    // cal_trouble_sleeping_post [calculate] 3
    cal_trouble_sleeping_post: string
    // cal_cannot_concentrate_post [calculate] 4
    cal_cannot_concentrate_post: string
    // cal_worried_future_post [calculate] 5
    cal_worried_future_post: string
    // cal_irritated_easily_post [calculate] 6
    cal_irritated_easily_post: string
    // cal_overwhelmed_life_post [calculate] 7
    cal_overwhelmed_life_post: string
    // cal_feel_anxious_post [calculate] 8
    cal_feel_anxious_post: string
    // cal_feel_tired_post [calculate] 9
    cal_feel_tired_post: string
    // cal_feel_hopeless_post [calculate] 10
    cal_feel_hopeless_post: string
    // cal_feel_afraid_post [calculate] 11
    cal_feel_afraid_post: string
    // cal_feel_worthless_post [calculate] 12
    cal_feel_worthless_post: string
    // cal_life_no_value_post [calculate] 13
    cal_life_no_value_post: string
    // resilience_post [note] RESILIENCE
    resilience_post: string
    // cal_people_support_post [calculate] 1
    cal_people_support_post: string
    // cal_past_experiences_post [calculate] 2
    cal_past_experiences_post: string
    // cal_hope_future_post [calculate] 3
    cal_hope_future_post: string
    // cal_believe_things_post [calculate] 4
    cal_believe_things_post: string
    // cal_life_worth_post [calculate] 5
    cal_life_worth_post: string
    // cal_ask_support_post [calculate] 6
    cal_ask_support_post: string
    // cal_connected_people_post [calculate] 7
    cal_connected_people_post: string
    // cal_difficult_moments_post [calculate] 8
    cal_difficult_moments_post: string
    // cal_faith_hope_post [calculate] 9
    cal_faith_hope_post: string
    // cal_difficult_situations_post [calculate] 10
    cal_difficult_situations_post: string
    // cal_overcoming_difficulties_post [calculate] 11
    cal_overcoming_difficulties_post: string
    // cal_influence_wellbeing_post [calculate] 12
    cal_influence_wellbeing_post: string
    // cal_life_purpose_post [calculate] 13
    cal_life_purpose_post: string
    // cal_share_experiences_post [calculate] 14
    cal_share_experiences_post: string
    // cal_goals_life_post [calculate] 15
    cal_goals_life_post: string
    // cal_skills_cope_post [calculate] 16
    cal_skills_cope_post: string
    // cal_meaning_life_post [calculate] 17
    cal_meaning_life_post: string
    // who_post [note] WHO 5 Post-Test
    who_post: string
    // cal_good_mood_post [calculate] 1
    cal_good_mood_post: string
    // cal_felt_calm_post [calculate] 2
    cal_felt_calm_post: string
    // cal_active_energy_post [calculate] 3
    cal_active_energy_post: string
    // cal_feeling_refreshed_post [calculate] 4
    cal_feeling_refreshed_post: string
    // cal_interesting_things_post [calculate] 5
    cal_interesting_things_post: string
    // total_pre [note] TOTAL PRE
    total_pre: string
    // cal_total_psychological_distress_pre [calculate] Psychological distress
    cal_total_psychological_distress_pre: string
    // cal_total_psycosocial_coping_pre [calculate] Psycosocial Coping
    cal_total_psycosocial_coping_pre: string
    // cal_total_who_pre [calculate] WHO 5
    cal_total_who_pre: string
    // total_post [note] TOTAL Post
    total_post: string
    // cal_total_psychological_distress_post [calculate] Psychological distress
    cal_total_psychological_distress_post: string
    // cal_total_psycosocial_coping_post [calculate] Psycosocial Coping
    cal_total_psycosocial_coping_post: string
    // cal_total_who_post [calculate] WHO 5
    cal_total_who_post: string
    // total_changes [note] CHANGES
    total_changes: string
    // cal_total_self_assessment [calculate] Self-assessment of emotional state)
    cal_total_self_assessment: string
    // cal_total_psychological_distress_changes [calculate] Psychological distress
    cal_total_psychological_distress_changes: string
    // cal_total_psycosocial_coping_changes [calculate] Psycosocial Coping
    cal_total_psycosocial_coping_changes: string
    // cal_total_who_changes [calculate] WHO 5
    cal_total_who_changes: string
  }
  export const options = {
    staff_to_insert_their_DRC_office: {
      dnipro: `Dnipro`,
      kharkiv: `Kharkiv`,
      mykolaiv: `Mykolaiv`,
      sumy: `Sumy`,
      barvinkove: `Barvinkove`,
      chernihiv: `Chernihiv`,
      lviv: `Lviv`,
      slovyansk: `Slovyansk`,
    },
    staff_code_001: {
      CEJ001: `CEJ001`,
      CEJ002: `CEJ002`,
      CEJ003: `CEJ003`,
      CEJ004: `CEJ004`,
      CEJ005: `CEJ005`,
      CEJ006: `CEJ006`,
      CEJ007: `CEJ007`,
      CEJ008: `CEJ008`,
      CEJ009: `CEJ009`,
      CEJ010: `CEJ010`,
      CEJ011: `CEJ011`,
      CEJ012: `CEJ012`,
      CEJ013: `CEJ013`,
      CEJ014: `CEJ014`,
      CEJ015: `CEJ015`,
      CEJ016: `CEJ016`,
      UMY001: `UMY001`,
      UMY002: `UMY002`,
      UMY003: `UMY003`,
      UMY004: `UMY004`,
      UMY005: `UMY005`,
      UMY006: `UMY006`,
      UMY007: `UMY007`,
      UMY008: `UMY008`,
      UMY009: `UMY009`,
      UMY010: `UMY010`,
      UMY011: `UMY011`,
      UMY012: `UMY012`,
      UMY013: `UMY013`,
      UMY014: `UMY014`,
      UMY015: `UMY015`,
      UMY016: `UMY016`,
      UMY017: `UMY017`,
      UMY018: `UMY018`,
      UMY019: `UMY019`,
      UMY020: `UMY020`,
      UMY021: `UMY021`,
      UMY022: `UMY022`,
      UMY023: `UMY023`,
      UMY024: `UMY024`,
      UMY025: `UMY025`,
      UMY026: `UMY026`,
      UMY027: `UMY027`,
      UMY028: `UMY028`,
      UMY029: `UMY029`,
      UMY030: `UMY030`,
      HRK001: `HRK001`,
      HRK002: `HRK002`,
      HRK003: `HRK003`,
      HRK004: `HRK004`,
      HRK005: `HRK005`,
      HRK006: `HRK006`,
      HRK007: `HRK007`,
      HRK008: `HRK008`,
      HRK009: `HRK009`,
      HRK010: `HRK010`,
      HRK011: `HRK011`,
      HRK012: `HRK012`,
      HRK013: `HRK013`,
      HRK014: `HRK014`,
      HRK015: `HRK015`,
      HRK020: `HRK020`,
      HRK021: `HRK021`,
      HRK023: `HRK023`,
      DNK001: `DNK001`,
      DNK002: `DNK002`,
      DNK003: `DNK003`,
      DNK004: `DNK004`,
      DNK005: `DNK005`,
      DNK006: `DNK006`,
      DNK007: `DNK007`,
      DNK008: `DNK008`,
      DNK009: `DNK009`,
      DNK010: `DNK010`,
      DNK011: `DNK011`,
      DNK012: `DNK012`,
      DNK013: `DNK013`,
      DNK014: `DNK014`,
      DNK015: `DNK015`,
      DNK016: `DNK016`,
      DNK017: `DNK017`,
      DNK018: `DNK018`,
      DNK019: `DNK019`,
      DNK020: `DNK020`,
      DNK021: `DNK021`,
      DNK022: `DNK022`,
      DNK023: `DNK023`,
      DNK024: `DNK024`,
      DNK025: `DNK025`,
      DNK026: `DNK026`,
      DNK027: `DNK027`,
      DNK028: `DNK028`,
      DNK029: `DNK029`,
      DNK030: `DNK030`,
      LWO001: `LWO001`,
      LWO002: `LWO002`,
      LWO003: `LWO003`,
      LWO004: `LWO004`,
      LWO005: `LWO005`,
      LWO006: `LWO006`,
      LWO007: `LWO007`,
      LWO008: `LWO008`,
      LWO009: `LWO009`,
      LWO010: `LWO010`,
      LWO011: `LWO011`,
      LWO012: `LWO012`,
      LWO013: `LWO013`,
      LWO014: `LWO014`,
      LWO015: `LWO015`,
      NVL001: `NVL001`,
      NVL002: `NVL002`,
      NVL003: `NVL003`,
      NVL004: `NVL004`,
      NVL005: `NVL005`,
      NVL006: `NVL006`,
      NVL007: `NVL007`,
      NVL008: `NVL008`,
      NVL009: `NVL009`,
      NVL010: `NVL010`,
      NVL011: `NVL011`,
      NVL012: `NVL012`,
      NVL013: `NVL013`,
      NVL014: `NVL014`,
      NVL015: `NVL015`,
      NVL016: `NVL016`,
      NVL017: `NVL017`,
      NVL018: `NVL018`,
      NVL019: `NVL019`,
      NVL020: `NVL020`,
      NVL021: `NVL021`,
      NVL022: `NVL022`,
      NVL023: `NVL023`,
      NVL024: `NVL024`,
      NVL025: `NVL025`,
      SLO001: `SLO001`,
      SLO002: `SLO002`,
      SLO003: `SLO003`,
      SLO004: `SLO004`,
      SLO005: `SLO005`,
      SLO006: `SLO006`,
      SLO007: `SLO007`,
      SLO008: `SLO008`,
    },
    project: {
      ukr000424_dmfa: `UKR-000424 DMFA`,
      ukr000426_sdc: `UKR-000426 SDC`,
      ukr000457_dmfa: `UKR-000457 DMFA`,
      ukr000461_uhf: `UKR-000461 UHF`,
      ukr000462_echo: `UKR-000462 ECHO`,
      ukr000467_norad: `UKR-000467 Norad`,
      ukr000475_uhf: `UKR-000475 UHF`,
      ukr000484_uhf: `UKR-000484 UHF`,
      ukr000284_bha: `UKR-000284 BHA`,
      ukr000309_okf: `UKR-000309 OKF`,
      ukr000314_uhf4: `UKR-000314 UHF IV`,
      ukr000322_echo2: `UKR-000322 ECHO`,
      ukr000329_sida: `UKR-000329 SIDA H2R`,
      ukr000336_uhf6: `UKR-000336 UHF VI`,
      ukr000345_bha2: `UKR-000345 BHA`,
      ukr000355_dmfa: `UKR-000355 DMFA`,
      ukr000363_uhf8: `UKR-000363 UHF VIII`,
      ukr000372_echo3: `UKR-000372 ECHO`,
      ukr000388_bha3: `UKR-000388 BHA`,
      ukr000397_gffo: `UKR-000397 GFFO`,
      ukr000423_echo4: `UKR-000423 ECHO`,
    },
    location: {
      logow: `Governmental collective site`,
      lopri: `Private collective site`,
      lohum: `Humanitarian hub`,
      locso: `CSO/CBO premises`,
      loloc: `Local authorities' premises`,
      locom: `Community space`,
      loedu: `Educational facility`,
      lopub: `Public service building`,
      loeres: `Resilience hubs`,
      other: `Other`,
    },
    hh_char_hh_det_gender: {
      male: `Male`,
      female: `Female`,
      other: `Other`,
      unspecified: `Unspecified`,
    },
    activity: {
      mhpss: `MHPSS awareness session`,
      pfa: `Psychological first aid (PFA)`,
      rsa: `Recreational/Social Activity`,
      fra: `Focused recreational activity`,
      pgs: `Psychosocial group session`,
      ace: `Commemorative event / community event`,
      ais: `Individual session`,
      p2p: `Peer to peer training`,
      community_dialogues_session: `Community Dialogues Session`,
      let: `PSS layer 2 recreational activity`,
      crisis_pss: `Crisis Psychosocial support`,
      cos_sessions: `CoS Follow-up sessions`,
      other: `Other`,
    },
    topic_session: {
      stigma_hromada: `Stigma in Hromada`,
      other: `Other`,
    },
    new_ben: {
      yes: `Yes`,
      no: `No`,
      bno: `Both new and old beneficiaries`,
    },
    hh_char_hh_det_status: {
      idp: `IDP`,
      idp_returnee: `IDP Returnee`,
      refugee_returnee: `Refugee Returnee`,
      returnee: `Returnee`,
      'non-displaced': `Non-displaced`,
      unspec: `Unspecified`,
      other: `Other`,
      refugee: `Refugee`,
      pnd: `Prefers not to disclose`,
    },
    complete_testing: {
      yes: `Yes`,
      no: `No`,
    },
    cycle_type: {
      short: `Short (5 sessions)`,
      short_6: `Short new cycle (6 sessions)`,
      long: `Long (8 sessions)`,
    },
    activity_other_001: {
      '3m_acos': `3 month after CoS`,
      '6m_acos': `6 month after CoS`,
      fise: `First session`,
      fose: `Follow session`,
      bofi: `Both first session and follow session`,
    },
    undefined: {
      idp: `IDP`,
      idp_returnee: `IDP Returnee`,
      refugee_returnee: `Refugee Returnee`,
      non_displaced: `Non-displaced`,
      refugee: `Refugee`,
      pnd: `Prefers not to disclose`,
    },
    difficulty_usual_language: {
      no: `NO – no difficulty`,
      yes_some: `YES – some difficulty`,
      yes_lot: `YES – a lot of difficulty`,
      cannot_all: `Cannot do at all`,
    },
    hh_char_civ_stat: {
      single: `Single`,
      married: `Married`,
      partner_abroad: `Partner abroad`,
      partner_missing: `Partner is missing`,
      divorced: `Divorced/separated`,
      widow: `Widow(er)`,
    },
    from: {
      self: `Self`,
      family_friends: `Family, friends`,
      community: `Community`,
      local_health: `Local health structures`,
      sensitization_activity: `Sensitization/Information activity`,
      other_drc_program: `Other DRC program`,
      other: `Other`,
    },
    distress_factors: {
      experienced_violence: `Experienced of violence`,
      gbv: `GBV`,
      killing_family_member: `Killing of family member/loved one`,
      experienced_torture: `Experienced torture/ill-treatment`,
      female_head_household: `Female head of household (stress due to new responsibilities )`,
      natural_death_loved_more2: `Natural death of loved one (more than 2 years ago)`,
      severe_chronic_mental: `Severe or chronic mental health condition`,
      lack_social_support: `Lack of social support/network`,
      forced_flee: `Forced to flee  (as IDP, refugee)`,
      witness_violence: `Witness of violence`,
      kidnapping_hostage: `Kidnapping/hostage`,
      disappearance_family: `Disappearance of family member/loved one`,
      destroyed_property: `Destroyed/lost property and/or income`,
      natural_death_loved_less2: `Natural death of loved one (less than 2 years ago)`,
      severe_chronic_medical: `Severe or chronic medical/physical condition`,
      discrimination_stigma: `Discrimination/stigma/marginalization`,
      detention_incarceration: `Detention / incarceration`,
      victim_explosive_ordnance: `Victim of Explosive Ordnance`,
      other: `Other`,
    },
    main_presented_symptoms: {
      cognitive_problems: `Cognitive problems (concentration, memory, decisions)`,
      eating_appetite_problems: `Eating / appetite problems`,
      fatigue: `Fatigue`,
      irritability: `Irritability`,
      mania: `Mania`,
      alcohol_substances: `Alcohol / substances / medication abuse`,
      constant_worrying: `Constant worrying`,
      sad_mood: `Sad mood / constant crying`,
      hopeless_despair: `Hopeless / despair`,
      feeling_worthless: `Feeling worthless / lack of confidence`,
      suicidal_thoughts: `Suicidal thoughts / ideation`,
      nightmares: `Nightmares / night terror`,
      hypervigilance: `Hypervigilance /Exaggerated startle responses`,
      inability_carry_daily: `Inability to carry out daily work`,
      hallucinations: `Hallucinations`,
      selfharm: `Self-harm`,
      social_interpersonal_isolation: `Social / interpersonal isolation and withdrawal`,
      general_body_pain: `General body pain and psychosomatic complaints`,
      sleeping_problems: `Sleeping problems`,
      thinking_much: `Thinking too much`,
      aggressiveness: `Aggressiveness`,
      sexual_problems: `Sexual problems / dysfunction`,
      anxiety: `Anxiety`,
      excessive_fear: `Excessive fear / phobia / feeling threatened`,
      loss_interest: `Loss of interest / anhedonia`,
      guilt_selfblame: `Guilt / self-blame`,
      excessive_anger: `Excessive anger`,
      suicide_attempt: `Suicide attempt`,
      flashbacks: `Flashbacks / reliving experiences`,
      avoidance: `Avoidance (of things that remind of the event)`,
      delusions: `Delusions`,
      compulsive_repetitive_behaviour: `Compulsive or repetitive behaviour or thoughts`,
      antisocial_behaviour: `Antisocial behaviour`,
      reduction_family_attachment: `Reduction of family attachment / involvement`,
      other: `Other`,
    },
    psychiatry_history: {
      none: `None`,
      present: `Present`,
      past: `Past`,
      both: `Both`,
    },
    medical_treatment: {
      yes: `Yes`,
      no: `No`,
      refused: `Refused`,
    },
    reason_closure: {
      objective_achieved: `Objective achieved`,
      symptoms_decreased: `Symptoms decreased`,
      person_referred: `Person referred`,
      person_improved_emotional: `Person improved their emotional well being`,
      drop_out_loss: `Drop out / loss of follow up`,
      different_expectations: `Different expectations`,
      dissatisfied_service: `Dissatisfied with service`,
      moved_away: `Moved away`,
      unable_trace: `Unable to trace`,
      other: `Other`,
    },
    referred: {
      other_psychology: `Other Psychology`,
      health: `Health (PHC, hospital, etc.)`,
      economic_employment_support: `Economic / employment support`,
      protection: `Protection (PPC/PCP)`,
      legal_support: `Legal support`,
      local_ngo: `local NGO`,
      not_referred: `Not referred`,
      other: `Other`,
    },
    status_case: {
      closed: `Closed`,
      continue: `Continue`,
    },
    type_testing: {
      pre: `Pre`,
      post: `Post`,
    },
    interesting_things_post: {
      all: `All the time`,
      most: `Most of the time`,
      sometimes: `Sometimes`,
      few: `A few times`,
      not_all: `Not at all`,
    },
    hh_char_hh_influence_understanding: {
      '0': `0`,
      '1': `1`,
      '2': `2`,
      '3': `3`,
      '4': `4`,
      '5': `5`,
    },
    group_relevant_issues: {
      idp: `IDPs`,
      veterans: `Veterans and/or military personnel`,
      older_adults: `Older adults`,
      ethnic_minorities: `Ethnic minorities`,
      pwd: `People with disabilities`,
      sex: `Sex and/or gender`,
      lgbtqi: `LGBTQI+`,
      mental_health: `Mental health`,
      religious_group: `Religious groups`,
      other: `Other`,
    },
    forms_complete_post: {
      self_assessment: `Self-assessment of emotional state`,
      psychological_distress: `Psychological distress`,
      psycosocial_coping: `Psycosocial Coping`,
      who5: `WHO 5`,
    },
    cpss_how_identified: {
      referred_protection_team: `Referred by protection team`,
      identified_psychologist: `Identified by psychologist`,
      self_referred: `Self-referred`,
      other: `Other`,
    },
    cpss_presenting_concern: {
      acute_stress_reaction: `Acute stress reaction`,
      panic: `Panic, severe anxiety`,
      grief: `Grief, loss`,
      shock: `Shock, disorientation`,
      physical_stress: `Physical stress reactions`,
      concern_relatives: `Concern for relatives`,
      other: `Other`,
    },
    cpss_duration: {
      less_15min: `< 15 min`,
      '15_30min': `15–30 min`,
      '30_45min': `30–45 min`,
      more_45min: `> 45 min`,
    },
    ben_det_oblast: {
      cherkaska: `Cherkaska`,
      chernihivska: `Chernihivska`,
      chernivetska: `Chernivetska`,
      dnipropetrovska: `Dnipropetrovska`,
      donetska: `Donetska`,
      'ivano-frankivska': `Ivano-Frankivska`,
      kharkivska: `Kharkivska`,
      khersonska: `Khersonska`,
      khmelnytska: `Khmelnytska`,
      kirovohradska: `Kirovohradska`,
      kyivska: `Kyivska`,
      luhanska: `Luhanska`,
      lvivska: `Lvivska`,
      mykolaivska: `Mykolaivska`,
      odeska: `Odeska`,
      poltavska: `Poltavska`,
      rivnenska: `Rivnenska`,
      sevastopilska: `Sevastopilska`,
      sumska: `Sumska`,
      ternopilska: `Ternopilska`,
      vinnytska: `Vinnytska`,
      volynska: `Volynska`,
      zakarpatska: `Zakarpatska`,
      zaporizka: `Zaporizka`,
      zhytomyrska: `Zhytomyrska`,
    },
    hh_char_hh_session: {
      session1: `Session 1`,
      session2: `Session 2`,
      session3: `Session 3`,
      session4: `Session 4`,
      session5: `Session 5`,
      session6: `Session 6`,
      session7: `Session 7`,
      session8: `Session 8`,
    },
  } as const

  const extractQuestionName = (_: Record<string, any>) => {
    const output: any = {}
    Object.entries(_).forEach(([k, v]) => {
      const arr = k.split('/')
      const qName = arr[arr.length - 1]
      output[qName] = v
    })
    return output
  }

  export const map = (_: Record<keyof T, any>): T =>
    ({
      ..._,
      date: _.date ? new Date(_.date) : undefined,
      new_ben_no: _.new_ben_no ? +_.new_ben_no : undefined,
      cycle_finished_at: _.cycle_finished_at ? new Date(_.cycle_finished_at) : undefined,
      group_relevant_issues: _.group_relevant_issues?.split(' '),
      numb_part: _.numb_part ? +_.numb_part : undefined,
      hh_char_hh_det: _['hh_char_hh_det']?.map(extractQuestionName).map((_: any) => {
        _['hh_char_date_birth'] = _.hh_char_date_birth ? new Date(_.hh_char_date_birth) : undefined
        _['hh_char_hh_det_age'] = _.hh_char_hh_det_age ? +_.hh_char_hh_det_age : undefined
        _['hh_char_hh_session'] = _.hh_char_hh_session?.split(' ')
        return _
      }),
      date_first_consultation: _.date_first_consultation ? new Date(_.date_first_consultation) : undefined,
      distress_factors: _.distress_factors?.split(' '),
      main_presented_symptoms: _.main_presented_symptoms?.split(' '),
      date_session1: _.date_session1 ? new Date(_.date_session1) : undefined,
      date_session2: _.date_session2 ? new Date(_.date_session2) : undefined,
      date_session3: _.date_session3 ? new Date(_.date_session3) : undefined,
      date_session4: _.date_session4 ? new Date(_.date_session4) : undefined,
      date_session5: _.date_session5 ? new Date(_.date_session5) : undefined,
      date_session6: _.date_session6 ? new Date(_.date_session6) : undefined,
      date_session7: _.date_session7 ? new Date(_.date_session7) : undefined,
      date_session8: _.date_session8 ? new Date(_.date_session8) : undefined,
      date_closure: _.date_closure ? new Date(_.date_closure) : undefined,
      type_testing: _.type_testing?.split(' '),
      forms_complete_pre: _.forms_complete_pre?.split(' '),
      self_assessment_pre: _.self_assessment_pre ? +_.self_assessment_pre : undefined,
      forms_complete_post: _.forms_complete_post?.split(' '),
      self_assessment_post: _.self_assessment_post ? +_.self_assessment_post : undefined,
    }) as T
}
