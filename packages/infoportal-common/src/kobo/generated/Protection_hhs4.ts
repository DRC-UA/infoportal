export namespace Protection_hhs4 {
  export type Option<T extends keyof typeof options> = keyof (typeof options)[T]
  // Form id: auzvpqKM8t94k9bphXocof
  export interface T {
    start: string
    end: string
    // introduction/date [date] Date
    date: Date | undefined
    // introduction/type_activity [select_one] Type of activity
    type_activity: undefined | Option<'type_activity'>
    // introduction/project [select_one] Project
    project: undefined | Option<'project'>
    // introduction/drc_staff [select_one] 1.1. Are you a DRC employee?
    drc_staff: undefined | Option<'filled_form_before'>
    // introduction/office [select_one] 1.1.1. DRC office
    office: undefined | Option<'office'>
    // introduction/partner [select_one] 1.1.2. Name of Partner Organization
    partner: undefined | Option<'partner'>
    // introduction/staff_code [select_one] 1.2. Staff code
    staff_code: undefined | Option<'staff_code'>
    // introduction/type_site [select_one] 1.3. Type of site
    type_site: undefined | Option<'type_site'>
    // introduction/present_yourself [select_one] 1.4. Introduce yourself and ask to speak to whoever is best placed to answer questions on behalf of the household
    present_yourself: undefined | Option<'filled_form_before'>
    // introduction/thanks_the_respondant [note] <span style="border-radius:8px;padding:8px 12px;display:block;background:rgb(255, 244, 229);color:rgb(102, 60, 0)">⚠️   If the respondent does not wish to participate, stop the interview and thank them for their time.</span>
    thanks_the_respondant: string
    // introduction/filled_form_before [select_one] 1.4.1. Have you filled out this form before?
    filled_form_before: undefined | Option<'filled_form_before'>
    // introduction/have_filled_form_before [note] <span style="border-radius:8px;padding:8px 12px;display:block;background:rgb(255, 244, 229);color:rgb(102, 60, 0)">If the person has completed the form before, please thank them for their time and ask if we can provide any other support.</span>
    have_filled_form_before: string
    // bio_data/not_loc [note] **Location where are you currently living**
    not_loc: string
    // bio_data/id_admin1 [select_one_from_file] 2.1.1. Oblast
    id_admin1: string
    // bio_data/admin1_name_en [hidden] Oblast name (EN):
    admin1_name_en: string
    // bio_data/admin1_name_ua [hidden] Oblast name (UA):
    admin1_name_ua: string
    // bio_data/admin1_main_code [hidden] Oblast main code:
    admin1_main_code: string
    // bio_data/id_admin2 [select_one_from_file] 2.1.2. Raion
    id_admin2: string
    // bio_data/admin2_name_en [hidden] Raion name (EN):
    admin2_name_en: string
    // bio_data/admin2_name_ua [hidden] Raion name (UA):
    admin2_name_ua: string
    // bio_data/admin2_main_code [hidden] Raion main code:
    admin2_main_code: string
    // bio_data/id_admin3 [select_one_from_file] 2.1.3. Hromada
    id_admin3: string
    // bio_data/admin3_name_en [hidden] Hromada name (EN):
    admin3_name_en: string
    // bio_data/admin3_name_ua [hidden] Hromada name (UA):
    admin3_name_ua: string
    // bio_data/admin3_main_code [hidden] Hromada main code:
    admin3_main_code: string
    // bio_data/id_admin4 [select_one_from_file] 2.1.4. Settlement
    id_admin4: string
    // bio_data/admin4_name_en [hidden] Settlement name (EN):
    admin4_name_en: string
    // bio_data/admin4_name_ua [hidden] Settlement name (UA):
    admin4_name_ua: string
    // bio_data/admin4_main_code [hidden] Settlement main code:
    admin4_main_code: string
    // bio_data/admin4_code [hidden] Settlement code:
    admin4_code: string
    // bio_data/admin4_name_code [hidden] Settlement name code:
    admin4_name_code: string
    // bio_data/latitude_admin4 [decimal] Settlement latitude:
    latitude_admin4: number | undefined
    // bio_data/longitude_admin4 [decimal] Settlement longitude:
    longitude_admin4: number | undefined
    // bio_data/gps_admin4 [hidden] Settlement gps:
    gps_admin4: string
    // bio_data/gps_geopoint_admin4 [geopoint] Location GPS coordinates:
    gps_geopoint_admin4: string
    // bio_data/collective_site [text] 2.1.5. Collective Site
    collective_site: string | undefined
    // household_information/ben_det_hh_size [integer] How many members are in your household?
    ben_det_hh_size: number | undefined
    // household_information/count_children [integer] How many children are 17 year and below?
    count_children: number | undefined
    // household_information/hh_char_hh_det [begin_repeat] Household composition
    hh_char_hh_det:
      | {
          hh_det_gender: undefined | Option<'hh_det_gender'> | undefined
          hh_det_age: number | undefined | undefined
          not_questions_difficulties: string | undefined
          difficulty: undefined | Option<'difficulty_usual_language'> | undefined
          difficulty_seeing: undefined | Option<'difficulty_usual_language'> | undefined
          difficulty_hearing: undefined | Option<'difficulty_usual_language'> | undefined
          difficulty_walking: undefined | Option<'difficulty_usual_language'> | undefined
          difficulty_remembering: undefined | Option<'difficulty_usual_language'> | undefined
          difficulty_washing: undefined | Option<'difficulty_usual_language'> | undefined
          difficulty_usual_language: undefined | Option<'difficulty_usual_language'> | undefined
          cal_difficulty_seeing: string | undefined
          cal_difficulty_hearing: string | undefined
          cal_difficulty_walking: string | undefined
          cal_difficulty_remembering: string | undefined
          cal_difficulty_washing: string | undefined
          cal_difficulty_usual_language: string | undefined
          cal_pwds: string | undefined
          cal_children: string | undefined
        }[]
      | undefined
    total_difficulty_seeing: string
    total_difficulty_hearing: string
    total_difficulty_walking: string
    total_difficulty_remembering: string
    total_difficulty_washing: string
    total_pwds: string
    total_difficulty_usual_language: string
    // displacement_status/describes_current_situation [select_one] 3.1. Which best describes your household's current situation?
    describes_current_situation: undefined | Option<'describes_current_situation'>
    // displacement_status/origin_of_displaced/origin_admin1_id [select_one_from_file] 3.1.1.1. Oblast
    origin_admin1_id: string
    // displacement_status/origin_of_displaced/origin_admin1_name_en [hidden] Oblast name (EN):
    origin_admin1_name_en: string
    // displacement_status/origin_of_displaced/origin_admin1_name_ua [hidden] Oblast name (UA):
    origin_admin1_name_ua: string
    // displacement_status/origin_of_displaced/origin_admin1_main_code [hidden] Oblast main code:
    origin_admin1_main_code: string
    // displacement_status/origin_of_displaced/origin_admin2_id [select_one_from_file] 3.1.1.2. Raion
    origin_admin2_id: string
    // displacement_status/origin_of_displaced/origin_admin2_name_en [hidden] Raion name (EN):
    origin_admin2_name_en: string
    // displacement_status/origin_of_displaced/origin_admin2_name_ua [hidden] Raion name (UA):
    origin_admin2_name_ua: string
    // displacement_status/origin_of_displaced/origin_admin2_main_code [hidden] Raion main code:
    origin_admin2_main_code: string
    // displacement_status/origin_of_displaced/origin_admin3_id [select_one_from_file] 3.1.1.3. Hromada
    origin_admin3_id: string
    // displacement_status/origin_of_displaced/origin_admin3_name_en [hidden] Hromada name (EN):
    origin_admin3_name_en: string
    // displacement_status/origin_of_displaced/origin_admin3_name_ua [hidden] Hromada name (UA):
    origin_admin3_name_ua: string
    // displacement_status/origin_of_displaced/origin_admin3_main_code [hidden] Hromada main code:
    origin_admin3_main_code: string
    // displacement_status/time_displaced [select_one] 3.1.2. When were you displaced from your home?
    time_displaced: undefined | Option<'when_home_damaged'>
    // displacement_status/main_cause_displacement [select_multiple] 3.1.3. What were the main causes of your displacement?
    main_cause_displacement: undefined | Option<'main_cause_displacement'>[]
    // displacement_status/main_cause_displacement_other [text] 3.1.3.1. If "Other", please specify
    main_cause_displacement_other: string | undefined
    // displacement_status/intend_situation_allows [select_one] 3.1.4. In the next 12 months, what does your household intend to do, if the situation allows?
    intend_situation_allows: undefined | Option<'intend_situation_allows'>
    // displacement_status/needed_displaced [select_one] 3.1.5. What would be needed to make this happen?
    needed_displaced: undefined | Option<'needed_displaced'>
    // displacement_status/needed_displaced_other [text] 3.1.5.1. If "Other", please specify
    needed_displaced_other: string | undefined
    // displacement_status/when_return_area [select_one] 3.2.1. When did you return to your area of origin (town/settlement)?
    when_return_area: undefined | Option<'when_home_damaged'>
    // displacement_status/currently_living_area [select_one] 3.2.2. Are you currently living in your pre-displacement home or elswhere in your area of origin?
    currently_living_area: undefined | Option<'currently_living_area'>
    // displacement_status/main_reason_returned [select_one] 3.2.3. What is the main reason you returned to your area of origin?
    main_reason_returned: undefined | Option<'main_reason_returned'>
    // displacement_status/main_reason_returned_other [text] 3.2.3.1. If "Other", please specify
    main_reason_returned_other: string | undefined
    // displacement_status/returned_reliable_information [select_one] 3.2.4. At the time you returned, did you have reliable information about current conditions in your area of origin (security, services, housing)?
    returned_reliable_information: undefined | Option<'returned_reliable_information'>
    // displacement_status/return_mainly_choice [select_one] 3.2.5. Looking back, would you say your return was mainly a choice, or did you feel you had no real alternative?
    return_mainly_choice: undefined | Option<'return_mainly_choice'>
    // displacement_status/considering_leaving [select_one] 3.2.6. Is your household currently considering leaving this area again?
    considering_leaving: undefined | Option<'considering_leaving'>
    // displacement_status/plan_stay_area [select_one] 3.3.1. Do you plan to stay in this area?
    plan_stay_area: undefined | Option<'plan_stay_area'>
    // displacement_status/possible_remain_area [select_multiple] 3.3.2. What has made it possible, or necessary, for your household to remain in this area?
    possible_remain_area: undefined | Option<'possible_remain_area'>[]
    // displacement_status/possible_remain_area_other [text] 3.3.2.1. If "Something else", please specify
    possible_remain_area_other: string | undefined
    // displacement_status/household_wanted_leave [select_one] 3.3.3. If your household wanted to leave, would you be able to do so safely (transport, resources, accessible route)?
    household_wanted_leave: undefined | Option<'household_wanted_leave'>
    // displacement_status/hh_immediate_family [select_one] 3.4. Is everyone in your immediate family with you right now,or is anyone separated from you?
    hh_immediate_family: undefined | Option<'immediate_family'>
    // displacement_status/hh_separated_you [select_multiple] 3.4.1. Who has become separated from you?
    hh_separated_you: undefined | Option<'separated_you'>[]
    // displacement_status/hh_person_stayed_behind [select_one] 3.4.2. What was the reason this person stayed behind or became separated from you?
    hh_person_stayed_behind: undefined | Option<'person_stayed_behind'>
    // displacement_status/hh_person_stayed_behind_other [text] 3.4.2.1. If "Something else", please specify
    hh_person_stayed_behind_other: string | undefined
    // safety/overall_past_month_safe [select_one] 4.1.1. Overall, in the past month, how safe have you generally felt living in this location?
    overall_past_month_safe: undefined | Option<'overall_past_month_safe'>
    // safety/feel_less_safe [select_one] 4.1.2. Do you feel less safe at certain times or in certain places?
    feel_less_safe: undefined | Option<'feel_less_safe'>
    // safety/feel_less_safe_yes [select_multiple] 4.1.2.1. If "Yes", please select all that apply
    feel_less_safe_yes: undefined | Option<'feel_less_safe_yes'>[]
    // safety/feel_less_safe_yes_other [text] 4.1.2.1.1. If "Other", please specify
    feel_less_safe_yes_other: string | undefined
    // safety/main_factor_safety [select_multiple] 4.1.3. What are the main factors that impact your sense of safety?
    main_factor_safety: undefined | Option<'main_factor_safety'>[]
    // safety/main_factor_safety_other [text] 4.1.3.1. If "Other", please specify
    main_factor_safety_other: string | undefined
    // safety/experienced_restrictions [select_one] 4.1.4. In the past month, has your household experienced restrictions or barriers to moving freely?
    experienced_restrictions: undefined | Option<'tc_safety_options'>
    // safety/experienced_restrictions_yes [select_one] 4.1.4.1, If "Yes", what made it difficult or unsafe
    experienced_restrictions_yes: undefined | Option<'experienced_restrictions_yes'>
    // safety/experienced_rest_yes_other [text] 4.1.4.2, If "Something else", please specify
    experienced_rest_yes_other: string | undefined
    // safety/around_have_landmines [select_one] 4.2. Are there any places in or around your area that you believe may have landmines, unexploded shells, or other dangerous war remnants?
    around_have_landmines: undefined | Option<'tc_safety_options'>
    // safety/areas_feel_unsafe [select_one] 4.2.1. Do these areas make you feel unsafe, or stop you from doing things you normally do, like farming, walking certain routes, or collecting water or firewood?
    areas_feel_unsafe: undefined | Option<'areas_feel_unsafe'>
    // safety/anyone_check_dangerous [select_one] 4.2.2. Has anyone come to your area to check for, mark, or clear these dangerous items, or to explain how to stay safe around them?
    anyone_check_dangerous: undefined | Option<'anyone_check_dangerous'>
    // safety/someone_safe_mines [select_one] 4.2.3. Would it be helpful for someone to come and explain more about how to stay safe from mines and unexploded weapons in this area?
    someone_safe_mines: undefined | Option<'someone_safe_mines'>
    // safety/household_living [select_one] 4.3.1. Where is your household currently living?
    household_living: undefined | Option<'household_living'>
    // safety/home_been_damaged [select_one] 4.3.2. Has your home or property here been damaged because of shelling, a drone strike, or a missile strike?
    home_been_damaged: undefined | Option<'tc_safety_options'>
    // safety/when_home_damaged [select_one] 4.3.2.1. When was it damaged?
    when_home_damaged: undefined | Option<'when_home_damaged'>
    // safety/describe_home_damaged [select_one] 4.3.2.2. How would you describe the damage to your home?
    describe_home_damaged: undefined | Option<'describe_home_damaged'>
    // safety/currently_living_somewhere [select_one] 4.3.2.3. Because of this damage, is your household currently living somewhere other than your usual home?
    currently_living_somewhere: undefined | Option<'currently_living_somewhere'>
    // safety/living_somewhere_other [text] 4.3.2.3.1. If "Other", please specify
    living_somewhere_other: string | undefined
    // safety/need_most_damage [select_multiple] 4.3.2.4. What does your household need most right now because of this damage?
    need_most_damage: undefined | Option<'need_most_damage'>[]
    // safety/origin_place_home_damage [select_one] 4.3.2.5. Do you know if a house in your region of origin was damaged or destroyed?
    origin_place_home_damage: undefined | Option<'origin_place_home_damage'>
    // safety/report_register_damage [select_one] 4.3.3. Has your household been able to report or register this damage with the authorities (for compensation or repair assistance)?
    report_register_damage: undefined | Option<'report_register_damage'>
    // safety/experience_barriers_registering [select_one] 4.3.4. Did you experience barriers during registration?
    experience_barriers_registering: undefined | Option<'experience_barriers_registering'>
    // safety/experience_barriers_registering_other [text] 4.3.4.1. If "Other", please specify
    experience_barriers_registering_other: string | undefined
    // safety/applied_compensation_program [select_one] 4.3.5. If damaged or destroyed, have you applied for any compensation program?
    applied_compensation_program: undefined | Option<'applied_compensation_program'>
    // safety/not_applied_compensation [select_multiple] 4.3.6. If no, what was the reason you have not appied for compensation?
    not_applied_compensation: undefined | Option<'not_applied_compensation'>[]
    // safety/not_applied_compensation_other [text] 4.3.6.1. If "Other", please specify
    not_applied_compensation_other: string | undefined
    // safety/long_receive_compensation [select_one] 4.3.7. How long did it take to receive the compensation?
    long_receive_compensation: undefined | Option<'long_receive_compensation'>
    // legal_identity/everyone_have_personal [select_one] 5.1. Does everyone in your household have their personal identity documents ?
    everyone_have_personal: undefined | Option<'civil_documents'>
    // legal_identity/documentation_missing [select_multiple] 5.1.1. Why is documentation missing
    documentation_missing: undefined | Option<'tried_help_needed_yes'>[]
    // legal_identity/documentation_missing_other [text] 5.1.1.1. If "Something else", please specify
    documentation_missing_other: string | undefined
    // legal_identity/documentation_missing_comments [text] 5.1.2. What personal identity documents are missing?
    documentation_missing_comments: string | undefined
    // legal_identity/civil_documents [select_one] 5.2 Does everyone in your household have civil documents?
    civil_documents: undefined | Option<'civil_documents'>
    // legal_identity/missing_civil_documents [select_multiple] 5.2.1. Please specify what documentation is missing
    missing_civil_documents: undefined | Option<'missing_civil_documents'>[]
    // legal_identity/missing_civil_documents_other [text] 5.2.1.1. If "Other", please specify
    missing_civil_documents_other: string | undefined
    // legal_identity/doc_current_accomodation [select_one] 5.3.2. Does your household have documents showing you own or have the right to live in your current accomodation — such as ownership papers, a rental agreement, or inheritance documents?
    doc_current_accomodation: undefined | Option<'doc_current_accomodation'>
    // legal_identity/doc_accomodation_some [select_multiple] 5.3.3 If some documents are missing, please list them
    doc_accomodation_some: undefined | Option<'doc_accomodation_some'>[]
    // legal_identity/doc_accomodation_some_other [text] 5.3.3.1. If "Other", please specify
    doc_accomodation_some_other: string | undefined
    // legal_identity/state_social_assistance [select_multiple] 5.5. Is your household recieving any state social  assistance?
    state_social_assistance: undefined | Option<'state_social_assistance'>[]
    // legal_identity/state_social_assistance_other [text] 5.5.1. If "Yes, other state or local assistance programms", please specify
    state_social_assistance_other: string | undefined
    // legal_identity/reason_no_state_assistance [select_one] 5.5.2. If not, what is the reason?
    reason_no_state_assistance: undefined | Option<'reason_no_state_assistance'>
    // legal_identity/reason_no_state_assistance_specific_paperwork [text] 5.5.2.1. A known reason for paperwork or registration problem
    reason_no_state_assistance_specific_paperwork: string | undefined
    // legal_identity/reason_no_state_assistance_other [text] 5.5.2.2. If "Other", please specify
    reason_no_state_assistance_other: string | undefined
    // discrimination/tried_help_needed [select_one] 6.1. In the past one month, has your household tried to get help or a service you needed — such as an ID document, healthcare, benefits, housing, or work — and not been able to get it?
    tried_help_needed: undefined | Option<'tc_safety_options'>
    // discrimination/tried_help_needed_yes [select_multiple] 6.1.1. In your opinion, why was this difficult?
    tried_help_needed_yes: undefined | Option<'tried_help_needed_yes'>[]
    // discrimination/tried_help_needed_yes_other [text] 6.1.1.1. If "Something else", please specify
    tried_help_needed_yes_other: string | undefined
    // discrimination/happened_result_not [select_multiple] 6.1.2. What happened as a result of not being able to get this?
    happened_result_not: undefined | Option<'happened_result_not'>[]
    // discrimination/happened_result_not_other [text] 6.1.2.1. If "Something else", please specify
    happened_result_not_other: string | undefined
    // discrimination/assistance_fairly_among [select_one] 6.2. In your view, is assistance provided by humanitarian organisations in this hromada distributed fairly among different households and groups (host community, IDPs, returnees)?
    assistance_fairly_among: undefined | Option<'assistance_fairly_among'>
    // discrimination/clearly_explain_criteria [select_one] 6.3. Do local authorities clearly explain the criteria and reasons behind their decisions (e.g., aid targeting, housing repair priority)?
    clearly_explain_criteria: undefined | Option<'clearly_explain_criteria'>
    // disinformation/confusing_information_evacuation [select_one] 7.1. In the past one month, has your household found it confusing or hard to get clear information about things like evacuation, benefits, or available services?
    confusing_information_evacuation: undefined | Option<'tc_safety_options'>
    // disinformation/confusing_information_yes [select_multiple] 7.1.1. What was it about?
    confusing_information_yes: undefined | Option<'confusing_information_yes'>[]
    // disinformation/confusing_information_yes_other [text] 7.1.1.1. If "Something else", please specify
    confusing_information_yes_other: string | undefined
    // disinformation/confusion_miss_something [select_one] 7.1.2. Did this confusion cause your household to miss out on something, or make a decision you later regretted — like evacuating late, missing a deadline, or not applying for something you were owed?
    confusion_miss_something: undefined | Option<'tc_safety_options'>
    // disinformation/confusion_miss_something_yes [text] 7.1.2.1. If "Yes", please specify what
    confusion_miss_something_yes: string | undefined
    // disinformation/household_figure [select_one] 7.1.3. How did your household figure what to do?
    household_figure: undefined | Option<'household_figure'>
    // disinformation/household_figure_other [text] 7.1.3.1. If "Something else", please specify
    household_figure_other: string | undefined
    // livelihoods/household_best_describes [select_multiple] 8.1. For each adult in your household who could work, what best describes what they are doing right now?
    household_best_describes: undefined | Option<'household_best_describes'>[]
    // livelihoods/household_best_describes_other [text] 8.1.1. If "Other", please specify
    household_best_describes_other: string | undefined
    // livelihoods/monthly_income [select_one] 8.2. Which range best describes your household’s total monthly income from all sources (UAH)?
    monthly_income: undefined | Option<'monthly_income'>
    // livelihoods/leaving_area_find_work [select_one] 8.3. Has anyone in your household considered leaving this area to find work elsewhere in Ukraine or abroad?
    leaving_area_find_work: undefined | Option<'tc_safety_options'>
    // livelihoods/leaving_area_find_work_yes [select_one] 8.3.1. Has this involved a specific job offer or recruiter?
    leaving_area_find_work_yes: undefined | Option<'tc_safety_options'>
    // livelihoods/biggest_obstacle_work [select_multiple] 8.4. What has been the biggest obstacles to getting safe, steady work for working age adults in your household?
    biggest_obstacle_work: undefined | Option<'biggest_obstacle_work'>[]
    // livelihoods/biggest_obstacle_work_other [text] 8.4.1. If "Other", please specify
    biggest_obstacle_work_other: string | undefined
    // livelihoods/biggest_obstacle_work_more [text] 8.4.2. What other obstacles prevent from employment?
    biggest_obstacle_work_more: string | undefined
    // livelihoods/experienced_problems_employment [select_multiple] 8.5.5. Have any household members experienced problems with employment in the last 12 months?
    experienced_problems_employment: undefined | Option<'experienced_problems_employment'>[]
    // livelihoods/experienced_problems_employment_other [text] 8.5.5.1. If "Other", please specify
    experienced_problems_employment_other: string | undefined
    // mental_health/experiencing_distress [select_one] 9.1. Are there household members experiencing distress?
    experiencing_distress: undefined | Option<'tc_experiencing_distress'>
    // mental_health/experiencing_distress_help_access [select_one] 9.2. Do household members experiencing distress have access to relevant care and services?
    experiencing_distress_help_access: undefined | Option<'tc_experiencing_distress_help_access'>
    // mental_health/experiencing_distress_help_access_yes [text] 9.2.1. If yes or partially, could you specify please
    experiencing_distress_help_access_yes: string | undefined
    // mental_health/barriers_mental_health [select_multiple] 9.3. What are the barriers to access services?
    barriers_mental_health: undefined | Option<'tc_barriers_mental_health'>[]
    // mental_health/barriers_mental_health_other [text] 9.3.1. If "Other", please specify
    barriers_mental_health_other: string | undefined
    // mental_health/major_stress_factors [select_multiple] 9.4. What do you think/feel are the major stress factors for you and your household members?
    major_stress_factors: undefined | Option<'tc_major_stress_factors'>[]
    // mental_health/major_stress_factors_other [text] 9.4.1. If "Other", please specify
    major_stress_factors_other: string | undefined
    // mental_health/coping_strategies [select_multiple] 9.6. What coping strategies do household members use to manage stress?
    coping_strategies: undefined | Option<'tc_coping_strategies'>[]
    // mental_health/coping_strategies_other [text] 9.6.1. If "Other", please specify
    coping_strategies_other: string | undefined
    // family_separation/immediate_family [select_one] 2.1. Is everyone in your immediate family with you right now,or is anyone separated from you?
    immediate_family: undefined | Option<'immediate_family'>
    // family_separation/separated_you [select_multiple] 2.1.1. Who has become separated from you?
    separated_you: undefined | Option<'separated_you'>[]
    // family_separation/person_stayed_behind [select_one] 2.1.2. What was the reason this person stayed behind or became separated from you?
    person_stayed_behind: undefined | Option<'person_stayed_behind'>
    // family_separation/person_stayed_behind_other [text] 2.1.2.1. If "Something else", please specify
    person_stayed_behind_other: string | undefined
    // area_origin/not_area_travel [note] **3.1 Which area did you travel from?**
    not_area_travel: string
    // area_origin/id_admin1_at [select_one_from_file] 3.1.1. Oblast
    id_admin1_at: string
    // area_origin/admin1_name_en_at [hidden] Oblast name (EN):
    admin1_name_en_at: string
    // area_origin/admin1_name_ua_at [hidden] Oblast name (UA):
    admin1_name_ua_at: string
    // area_origin/admin1_main_code_at [hidden] Oblast main code:
    admin1_main_code_at: string
    // area_origin/id_admin2_at [select_one_from_file] 3.1.2.Raion
    id_admin2_at: string
    // area_origin/admin2_name_en_at [hidden] Raion name (EN):
    admin2_name_en_at: string
    // area_origin/admin2_name_ua_at [hidden] Raion name (UA):
    admin2_name_ua_at: string
    // area_origin/admin2_main_code_at [hidden] Raion main code:
    admin2_main_code_at: string
    // area_origin/id_admin3_at [select_one_from_file] 3.1.3. Hromada
    id_admin3_at: string
    // area_origin/admin3_name_en_at [hidden] Hromada name (EN):
    admin3_name_en_at: string
    // area_origin/admin3_name_ua_at [hidden] Hromada name (UA):
    admin3_name_ua_at: string
    // area_origin/admin3_main_code_at [hidden] Hromada main code:
    admin3_main_code_at: string
    // area_origin/id_admin4_at [select_one_from_file] 3.1.4. Settlement
    id_admin4_at: string
    // area_origin/admin4_name_en_at [hidden] Settlement name (EN):
    admin4_name_en_at: string
    // area_origin/admin4_name_ua_at [hidden] Settlement name (UA):
    admin4_name_ua_at: string
    // area_origin/admin4_main_code_at [hidden] Settlement main code:
    admin4_main_code_at: string
    // area_origin/admin4_code_at [hidden] Settlement code:
    admin4_code_at: string
    // area_origin/admin4_name_code_at [hidden] Settlement name code:
    admin4_name_code_at: string
    // area_origin/when_leave [date] 3.2. When did you leave?
    when_leave: Date | undefined
    // area_origin/main_reason_left [select_multiple] 3.3. What were the main reasons you left?
    main_reason_left: undefined | Option<'main_reason_left'>[]
    // area_origin/main_reason_left_other [text] 3.3.1. If "Other", please specify
    main_reason_left_other: string | undefined
    // area_origin/how_travel_here [select_one] 3.4. How did you travel here?
    how_travel_here: undefined | Option<'how_travel_here'>
    // area_origin/how_travel_here_other [text] 3.4.1. If "Other", please specify
    how_travel_here_other: string | undefined
    // area_origin/during_journey_happen [select_multiple] 3.5. During your journey here, did any of the following happen to you or your family?
    during_journey_happen: undefined | Option<'during_journey_happen'>[]
    // area_origin/during_journey_happen_other [text] 3.5.1. If "Something else made us feel unsafe", please specify
    during_journey_happen_other: string | undefined
    // area_origin/leaving_anyone_offered [select_one] 3.6. Since leaving, has anyone offered your household work, transport, accommodation, or money in a way that felt pressuring, uncertain, or too good to be true?
    leaving_anyone_offered: undefined | Option<'tc_safety_options'>
    // documentation/everyone_identity_documents [select_one] 4.1. Does everyone in your household have their identity documents and civil documents with them?
    everyone_identity_documents: undefined | Option<'tc_safety_options'>
    // documentation/lost_identity_documents [select_one] 4.2. Were these documents lost during your journey, left behind, or did you not have them before?
    lost_identity_documents: undefined | Option<'lost_identity_documents'>
    // documentation/lost_identity_documents_other [text] 4.2.1. If "Other", please specify
    lost_identity_documents_other: string | undefined
    // documentation/identity_documents_missing [select_multiple] 4.3. What documents are you missing?
    identity_documents_missing: undefined | Option<'identity_documents_missing'>[]
    // onward_movement/go_after_tc [select_one] 5.1. Do you know where your household will go after this transit centre?
    go_after_tc: undefined | Option<'go_after_tc'>
    // onward_movement/oblast_after_tc [select_one] 5.2. Where do you plan to go to?
    oblast_after_tc: undefined | Option<'oblast_after_tc'>
    // onward_movement/assistance_received_tc [select_multiple] 5.3. What type of assistance have you received in the transit centre?
    assistance_received_tc: undefined | Option<'assistance_received_tc'>[]
    // onward_movement/assistance_received_tc_other [text] 5.3.1. If "Other", please specify
    assistance_received_tc_other: string | undefined
    // onward_movement/need_help_transport [select_one] 5.4. Do you need help with transport, accommodation, or information to continue your journey safely?
    need_help_transport: undefined | Option<'tc_safety_options'>
    // tc_safety/tc_safety_options [select_one] 6.1. Do you feel safe at the transit centre?
    tc_safety_options: undefined | Option<'tc_safety_options'>
    // tc_safety/tc_unsafe [text] 6.1.1. Why do you feel unsafe in the transit center?
    tc_unsafe: string | undefined
    // tc_safety/tc_shelter [select_one] 6.2. Do you have access to a shelter?
    tc_shelter: undefined | Option<'tc_shelter'>
    // tc_mental_health/tc_experiencing_distress [select_one] 7.1. Are there household members experiencing distress?
    tc_experiencing_distress: undefined | Option<'tc_experiencing_distress'>
    // tc_mental_health/tc_experiencing_distress_help_access [select_one] 7.2. Do household members experiencing distress have access to relevant care and services?
    tc_experiencing_distress_help_access: undefined | Option<'tc_experiencing_distress_help_access'>
    // tc_mental_health/tc_experiencing_distress_help_access_yes [text] 7.2.1. If yes or partially, could you specify please
    tc_experiencing_distress_help_access_yes: string | undefined
    // tc_mental_health/tc_barriers_mental_health [select_multiple] 7.3. What are the barriers to access services?
    tc_barriers_mental_health: undefined | Option<'tc_barriers_mental_health'>[]
    // tc_mental_health/tc_barriers_mental_health_other [text] 7.3.1. If "Other", please specify
    tc_barriers_mental_health_other: string | undefined
    // tc_mental_health/tc_major_stress_factors [select_multiple] 7.4. What do you think/feel are the major stress factors for you and your household members?
    tc_major_stress_factors: undefined | Option<'tc_major_stress_factors'>[]
    // tc_mental_health/tc_major_stress_factors_other [text] 7.4.1. If "Other", please specify
    tc_major_stress_factors_other: string | undefined
    // tc_mental_health/tc_coping_strategies [select_multiple] 7.5. What coping strategies do household members use to manage stress?
    tc_coping_strategies: undefined | Option<'tc_coping_strategies'>[]
    // tc_mental_health/tc_coping_strategies_other [text] 7.5.1. If "Other", please specify
    tc_coping_strategies_other: string | undefined
    // not_thank [note] **Thank the person for their time. Summarize any referrals made during this screening and confirm the household knows how/where to contact for follow-up support. Provide contact information for follow-up support**
    not_thank: string
  }
  export const options = {
    type_activity: {
      household: `Household Survey`,
      transit_center: `Transit Center Survey`,
    },
    project: {
      ukr000457_dmfa: `DMFA (UKR-000457)`,
      ukr000459_danida: `DANIDA (UKR-000459)`,
      ukr000462_echo: `ECHO (UKR-000462)`,
      ukr000484_uhf: `UHF (UKR-000484)`,
    },
    partner: {
      tenth_april: `Tenth of April`,
      pomogaem: `Pomogaem`,
    },
    filled_form_before: {
      yes: `Yes`,
      no: `No`,
    },
    undefined: {
      yes: `Yes`,
      no: `No`,
      other: `Other`,
    },
    office: {
      dnk: `Dnipro`,
      hrk: `Kharkiv`,
      nlv: `Mykolaiv`,
      umy: `Sumy`,
      brv: `Barvinkove`,
    },
    staff_code: {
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
      HRK016: `HRK016`,
      HRK017: `HRK017`,
      HRK018: `HRK018`,
      HRK019: `HRK019`,
      HRK020: `HRK020`,
      HRK021: `HRK021`,
      HRK022: `HRK022`,
      HRK024: `HRK024`,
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
      SLO001: `SLO001`,
      SLO002: `SLO002`,
      SLO003: `SLO003`,
      SLO004: `SLO004`,
      SLO005: `SLO005`,
      SLO006: `SLO006`,
      SLO007: `SLO007`,
      SLO008: `SLO008`,
      SLO009: `SLO009`,
      SLO010: `SLO010`,
      SLO011: `SLO011`,
      SLO012: `SLO012`,
      SLO013: `SLO013`,
      SLO014: `SLO014`,
      SLO015: `SLO015`,
      SLO016: `SLO016`,
      SLO017: `SLO017`,
      SLO018: `SLO018`,
      SLO019: `SLO019`,
      SLO020: `SLO020`,
      TTA1: `TTA1`,
      TTA2: `TTA2`,
      TTA3: `TTA3`,
      TTA4: `TTA4`,
      TTA5: `TTA5`,
      TTA6: `TTA6`,
      TTA7: `TTA7`,
      POM1: `POM1`,
      POM2: `POM2`,
      POM3: `POM3`,
    },
    type_site: {
      urban: `Urban area`,
      rural: `Rural area`,
    },
    difficulty_usual_language: {
      no_difficulty: `No, no difficulty`,
      some: `Yes, some difficulty`,
      lot: `Yes, a lot of difficulty`,
      cannot_all: `Cannot do at all`,
    },
    hh_det_gender: {
      male: `Male`,
      female: `Female`,
      unable_unwilling_to_answer: `Unable/unwilling to answer`,
      other: `Other`,
    },
    describes_current_situation: {
      not_displace: `I am living in my usual home area (not displaced)`,
      displaced: `I had to leave my home area because of conflict and am now living elsewhere (displaced)`,
      returnee: `I was displaced, but have since returned to my home area (returnee)`,
      pna: `Prefer not to answer`,
    },
    when_home_damaged: {
      less_3m: `Less than three months ago`,
      '3m_6m': `3-6 months ago`,
      '6m_12m': `6-12 months ago`,
      '1y_2y': `1-2 years ago`,
      more_2y: `More than 2 years ago`,
    },
    main_cause_displacement: {
      direct_shelling: `Direct shelling, missile, or drone attack on home or immediate area`,
      mandatory_evacuation: `Mandatory evacuation order by authorities`,
      front_line_approaching: `Front line approaching / area became occupied or contested`,
      presence_landmines: `Presence of landmines or unexploded ordnance in the area`,
      home_destroyed: `Home destroyed or made uninhabitable`,
      loss_access_basic: `Loss of access to basic services (water, electricity, heating)`,
      loss_livelihood: `Loss of livelihood or employment`,
      join_family_members: `To join or reunite with family members already displaced elsewhere`,
      concern_forced_conscription: `Concern about forced conscription/mobilization`,
      pna: `Prefer not to answer`,
      other: `Other`,
    },
    intend_situation_allows: {
      return_live: `Return to live in our area of origin (where we lived before displacement)`,
      stay: `Stay and settle permanently in this current location`,
      move_live: `Move to live in a different area (not our area of origin, not here)`,
      not_decided: `We have not yet decided`,
      pna: `Prefer not to answer`,
    },
    needed_displaced: {
      improved_security: `Improved security`,
      access_compensation: `Access to compensation/support with documentation`,
      access_livelihood: `Access to livelihood opportunities`,
      support_housing: `Support with housing`,
      other: `Other`,
    },
    currently_living_area: {
      own_home_undamaged: `In our own home (undamaged)`,
      own_home_repaired: `In our own home (repaired/partially damaged)`,
      elsewhere_area_relatives: `Elsewhere in the area (e.g., with relatives, rented, collective site) — our home is damaged/destroyed/unavailable`,
      elsewhere_area_other: `Elsewhere in the area — other reason`,
      pna: `Prefer not to answer`,
    },
    main_reason_returned: {
      security_situation: `Security situation in area of origin improved / hostilities decreased`,
      protect_property: `To protect or check on our property (concern it would be occupied/damaged if left empty)`,
      afford_sustain: `Could no longer afford to sustain displacement (rent, cost of living)`,
      accommodation_dis_loc: `Accommodation in displacement location closed or became unavailable (e.g., collective site closure)`,
      assistance_dis_loc: `Assistance/support in displacement location ended or was reduced`,
      reunite_family_members: `To reunite with family members who stayed or had already returned`,
      livelihood_available: `Livelihood or employment only available in area of origin`,
      access_healthcare: `Access to healthcare/services/humanitarian assistance is better in area of origin`,
      pressure_local_authorities: `Pressure or expectation from local authorities/host community to leave`,
      no_other_viable: `We had no other viable option`,
      pna: `Prefer not to answer`,
      other: `Other`,
    },
    returned_reliable_information: {
      good: `Yes, we had good information and made an informed decision`,
      some: `We had some information but significant uncertainty remained`,
      without: `No, we returned without clear information about current conditions`,
      pna: `Prefer not to answer`,
    },
    return_mainly_choice: {
      mainly: `Mainly our own choice`,
      mix: `A mix of choice and necessity`,
      no_real_alternative: `We felt we had no real alternative`,
      pna: `Prefer not to answer`,
    },
    considering_leaving: {
      intend_stay: `No, we intend to stay`,
      conditions_dont_improve: `Yes, if conditions don't improve`,
      planning_leave_again: `Yes, we are actively planning to leave again`,
      dk: `Don't know`,
      pna: `Prefer not to answer`,
    },
    plan_stay_area: {
      intend_stay: `Yes, we intend to stay`,
      conditions_dont_improve: `We are considering leaving if conditions don't improve`,
      planning_leave_again: `We are actively planning to leave again`,
      dk: `Don't know`,
      pna: `Prefer not to answer`,
    },
    possible_remain_area: {
      stay_regardless_situation: `This is our home, and we want to stay regardless of the situation`,
      life_here: `Our life, land, or livelihood is here`,
      member_unable_travel: `We are caring for a family member who is unable to travel safely (older person, person with disability, illness)`,
      not_financial_means: `We do not have the financial means to relocate`,
      not_aware_safe: `We are not aware of a safe or suitable place to go`,
      accurate_information_assistance: `We do not have accurate information about assistance available elsewhere`,
      travelling_not_feel_safe: `Travelling or evacuating itself does not feel safe right now`,
      staying_look_after: `We are staying to look after our home or property`,
      work_reasons_keep: `Work or employment reasons keep us here`,
      waiting_situation_develops: `We are waiting to see how the situation develops before deciding anything`,
      mobilization_checkpoints_concern: `Concern about mobilisation / passing checkpoints.`,
      pna: `Prefer not to answer`,
      other: `Something else`,
    },
    household_wanted_leave: {
      yes: `Yes`,
      lack_transport: `No — lack of transport/resources`,
      mobility_barrier: `No — mobility/health/disability-related barrier`,
      lack_information_evacuation: `No - lack of information about available evacuation/relocation options`,
      dk: `Don't know`,
      pna: `Prefer not to answer`,
    },
    overall_past_month_safe: {
      very_safe: `Very safe`,
      somewhat_safe: `Somewhat safe`,
      neither_safe: `Neither safe nor unsafe`,
      somewhat_unsafe: `Somewhat unsafe`,
      very_unsafe: `Very unsafe`,
      pna: `Prefer not to answer`,
    },
    feel_less_safe: {
      no: `No, it feels about the same throughout`,
      yes: `Yes`,
      dk: `Don't know`,
    },
    feel_less_safe_yes: {
      at_night: `At night`,
      certain_areas: `In certain areas of the settlement`,
      travelling_markets: `Travelling to markets or services`,
      travelling_roads: `On roads / while travelling`,
      during_air_alerts: `During air raid alerts`,
      other: `Other`,
    },
    main_factor_safety: {
      shelling_missile: `Shelling, missile, or drone attacks`,
      presence_landmines: `Presence of landmines or unexploded ordnance`,
      crime: `Crime (theft, robbery, extortion)`,
      presence_armed: `Presence or behaviour of armed/security actors`,
      harassment_discrimination: `Harassment or discrimination`,
      concern_safety_members: `Concern for the safety of specific family members`,
      general_uncertainty_future: `General uncertainty about the future`,
      pna: `Prefer not to answer`,
      other: `Other`,
    },
    tc_safety_options: {
      yes: `Yes`,
      no: `No`,
      pna: `Prefer not to answer`,
    },
    experienced_restrictions_yes: {
      fighting_shelling: `Fighting, shelling, or drone activity in the area`,
      landmines_unexploded: `Landmines or unexploded ordnance along the route`,
      no_public_transport_available: `No public transport available, or it doesn't go where we need`,
      cannot_afford_cost_transport: `Cannot afford the cost of transport`,
      checkpoints_dont_have: `Checkpoints, permits, or paperwork we don't have`,
      roads_damaged: `Roads or bridges are damaged or blocked`,
      family_member_difficult: `A family member's health, age, or disability makes travel difficult`,
      not_safe_travel: `Not safe to travel at the time services are open (e.g., due to frequent air raid alerts)`,
      fear_arrest_detention: `Fear of arrest, detention, or mistreatment along the way`,
      being_unfairly_treated: `Concern about being unfairly treated because of who we are`,
      pna: `Prefer not to answer`,
      other: `Something else`,
    },
    areas_feel_unsafe: {
      feel_unsafe: `Yes, feel unsafe`,
      avoid_areas: `Yes, avoid these areas/activities`,
      both: `Both`,
      no: `No`,
      pna: `Prefer not to answer`,
    },
    anyone_check_dangerous: {
      clearance: `Yes, clearance/marking has happened`,
      safety_information: `Yes, safety information was shared, but no clearance/marking`,
      no: `No, neither has happened`,
      dk: `Don't know`,
    },
    someone_safe_mines: {
      yes: `Yes`,
      no: `No`,
      received_information: `Already recieved this information`,
    },
    household_living: {
      our_home: `In our own home`,
      relatives: `With relatives or friends, in their home`,
      collective_site: `Collective site`,
      rented_housing: `Rented housing`,
      other: `Other`,
    },
    describe_home_damaged: {
      minor: `Minor damage (still fully livable)`,
      moderate: `Moderate damage (livable but needs repair)`,
      severe: `Severe damage (not currently safe or livable)`,
      completely_destroyed: `Completely destroyed`,
      pna: `Prefer not to answer`,
    },
    currently_living_somewhere: {
      living_there: `No, still living there`,
      staying_relatives: `Yes, staying with relatives/friends`,
      collective_site: `Yes, in a collective site/shelter`,
      renting_elsewhere: `Yes, renting elsewhere`,
      other: `Other`,
    },
    need_most_damage: {
      ecm: `Emergency shelter repair materials`,
      temporary_accommodation: `Temporary/alternative accommodation`,
      household_items: `Household items lost or destroyed (blankets, cooking items, etc.)`,
      heating: `Help with heating for the coming winter`,
      none: `None of the above right now`,
      shelter_repair: `Support with shelter repair (material, labour, cash)`,
      pna: `Prefer not to answer`,
    },
    report_register_damage: {
      registered: `Yes, registered/reported`,
      faced_difficulties: `Tried, but faced difficulties`,
      planning: `Not yet, but planning to`,
      dk_how: `No, and we don't know how`,
      pna: `Prefer not to answer`,
    },
    experience_barriers_registering: {
      registration_rejected: `Registration was rejected`,
      delays_process: `Delays in registration process`,
      not_familiar_process: `Unaware of not familiar with the registration process`,
      unable_registration_center: `Unable to access registration center`,
      costly_process: `Costly process / missing all property owners`,
      fear_conscription: `Fear of conscription`,
      lack_documentation: `Lack of documentation required`,
      not_experience: `Did not experience any challenges`,
      pna: `Prefer not to answer`,
      other: `Other`,
    },
    applied_compensation_program: {
      erecovery: `Yes, under the e-Recovery state programme for damaged housing`,
      certificate: `Yes, for a housing certificate`,
      voucher: `Yes, for a housing voucher`,
      ngo: `Yes,  for non-governmental humanitarian assistance for housing repairs`,
      not_applied: `No, I have not applied for compensation`,
    },
    not_applied_compensation: {
      lack_documents: `Lack of documents`,
      state_services_issues: `State services technical issues`,
      administrative_fees: `Administrative fees and taxes`,
      complexity_process: `Complexity of the process`,
      commission_denial: `Compensation Commission denial`,
      commission_not_working: `Compensation Commission is not working`,
      not_aware: `Was not aware of the compensation scheme`,
      other: `Other, e.g. joint property issues`,
    },
    long_receive_compensation: {
      '1m': `1 month`,
      '2m_3m': `Between  2-3 months`,
      '4m_6m': `Between 4-6 months`,
      '7m_12m': `Between 7-12 months`,
      more_12m: `More than 12 month`,
      still_pending: `Still pending`,
      rejected: `Application was rejected`,
    },
    civil_documents: {
      yes: `Yes, everyone has what they need`,
      no: `No, some are missing`,
      pna: `Prefer not to answer`,
    },
    missing_civil_documents: {
      marriage_cerificate: `Marriage/divorce certificate`,
      death_certificate: `Death certificate of a relative`,
      birth_certificate: `Birth certificate of children`,
      extracts_state_register: `Extracts from the State Register of Civil Status Acts`,
      adoption_related: `Adoption-related documents`,
      education_certificates: `Education certificates`,
      idp_certificate: `IDP certificate`,
      disability_certificate: `Disability certificate`,
      war_disability_status: `War-related disability status certificate`,
      war_veteran_certificate: `War veteran certificate`,
      prisoner_war_status: `Documents confirming prisoner of war status`,
      dk: `Don't know`,
      pna: `Prefer not to answer`,
      other: `Other`,
    },
    doc_current_accomodation: {
      yes: `Yes`,
      no: `No`,
      some: `Some, but not all`,
      pna: `Prefer not to answer`,
    },
    doc_accomodation_some: {
      property_titles: `Property titles (ownership papers)`,
      land_documents: `Land documents`,
      rental_agreement: `Rental or lease agreement`,
      inheritance_documents: `Inheritance documents`,
      accomodation_agreement: `Accommodation agreement with collective site`,
      registration_state_registrar: `Registration in State Registrar of Real Property Rights (DRRP)`,
      dk: `Don't know and need legal support`,
      pna: `Prefer not to answer`,
      other: `Other`,
    },
    state_social_assistance: {
      pension: `Yes, pension`,
      idp_allowance: `Yes, IDP allowance`,
      basic_social_assistance: `Yes, basic social assistance`,
      low_income_support: `Yes, low income family support`,
      other: `Yes, other state or local assistance programs`,
      some_family_recieving: `Some family members are recieving support, but not all family members`,
      no: `No`,
      pna: `Prefer not to answer`,
    },
    reason_no_state_assistance: {
      paperwork_problem: `A paperwork or registration problem (e.g., missing document, incorrect details on file, ID/verification not completed, banking issue) — please specify if known`,
      not_eligible: `We were assessed as not eligible based on our income, savings, or property`,
      maximum_time_allowance: `We reached the maximum time allowed for this allowance`,
      application_processed: `Our application is still being processed`,
      denied_before: `We were denied before and haven't reapplied`,
      dk_could_apply: `We didn't know we could apply, or didn't know how`,
      dk: `Don't know`,
      pna: `Prefer not to answer`,
      other: `Other`,
    },
    tried_help_needed_yes: {
      cost_high: `The cost was too high`,
      didnt_documents_required: `We didn't have the documents required`,
      too_away: `It was too far away or hard to travel there`,
      office_closed: `The office was closed, destroyed, or short-staffed`,
      'didn’t_information': `We didn't have enough information about how to apply`,
      treated_unfairly_compared: `We felt we were treated unfairly compared to others`,
      dk: `Don't know`,
      other: `Something else`,
    },
    happened_result_not: {
      went_without: `Went without it`,
      borrowed_money: `Borrowed money or resources to manage another way`,
      help_family: `Got help from family, friends, or neighbours`,
      help_ngo: `Got help from an NGO or humanitarian organization`,
      trying_eventually_succeeded: `Kept trying, and eventually succeeded`,
      trying_havent_succeeded: `Kept trying, but still haven't succeeded`,
      stopped_trying: `We stopped trying to access the service`,
      other: `Something else`,
    },
    assistance_fairly_among: {
      always_fair: `Always fair`,
      mostly_fair: `Mostly fair`,
      mostly_unfair: `Mostly unfair`,
      always_unfair: `Always unfair`,
      dk: `Don't know`,
      pna: `Prefer not to answer`,
    },
    clearly_explain_criteria: {
      always: `Always`,
      usually: `Usually`,
      rarely: `Rarely`,
      never: `Never`,
      dk: `Don't know`,
    },
    confusing_information_yes: {
      evacuation: `Evacuation (when, how, or where to go)`,
      pension: `Pension or social benefits`,
      humanitarian_assistance: `Humanitarian assistance or services available`,
      other: `Something else`,
    },
    household_figure: {
      asked_relative: `Asked a relative, friend, or neighbour`,
      asked_local_leader: `Asked a local leader, social worker, or official`,
      help_ngo: `Got help from an NGO or humanitarian organization`,
      searched_online: `Searched online or on social media`,
      havent_figured: `Still haven't figure what to do`,
      other: `Something else`,
    },
    household_best_describes: {
      official_job: `Has an official job with a signed contract`,
      informal_work: `Does informal or undocumented work`,
      self_employed: `Self-employed or runs their own business`,
      seasonal_labour: `Does seasonal or short-term/casual labour`,
      works_farming: `Works in farming (own land or someone else's)`,
      doesnt_work_looking: `Doesn't have work, and is looking for it`,
      doesnt_work_isnt_looking: `Doesn't have work, and isn't currently looking`,
      retired: `Retired`,
      other: `Other`,
    },
    monthly_income: {
      no_income: `No income`,
      less_subsistence_minimum: `Under 3,209 (below the official subsistence minimum for one person)`,
      to_2subsistence_minimum: `3,209 – 6,417 (up to 2x subsistence minimum)`,
      to_3subsistence_minimum: `6,418 – 9,626 (up to 3x subsistence minimum)`,
      to_5subsistence_minimum: `9,627 – 16,043 (up to 5x subsistence minimum)`,
      more_5subsistence_minimum: `Over 16,043 (more than 5x subsistence minimum)`,
      pna: `Prefer not to answer`,
    },
    biggest_obstacle_work: {
      not_enough_jobs: `Not enough jobs`,
      health_disability: `Health/disability`,
      caregiving_responsibilities: `Caregiving responsibilities`,
      lacking_skills: `Lacking skills/training`,
      no_reliable_transport: `No reliable transport`,
      security_situation: `Security situation`,
      missing_paperwork: `Missing paperwork`,
      age_based_rejection: `Age-based rejection`,
      low_salary_offers: `Low salary offers`,
      not_applicable: `Not applicable`,
      mobilizartion_fear: `Fear of mobilisation`,
      no_obstacles: `No obstacles`,
      other: `Other`,
    },
    experienced_problems_employment: {
      delayed_wages: `Delayed wages`,
      unpaid_wages: `Unpaid wages`,
      different_conditions: `Different conditions than originally promised`,
      excessive_working_hours: `Excessive working hours`,
      unsafe_working_conditions: `Unsafe working conditions`,
      pressure_continue_working: `Pressure to continue working`,
      none: `None`,
      other: `Other`,
    },
    tc_experiencing_distress: {
      yes: `Yes`,
      no: `No`,
      dk: `Don’t know`,
      dwa: `Don't want to answer`,
    },
    tc_experiencing_distress_help_access: {
      yes: `Yes`,
      partially: `Partially`,
      no: `No`,
      dk: `Don’t know`,
      dwa: `Don't want to answer`,
    },
    tc_barriers_mental_health: {
      lack_information: `Lack of information`,
      distance_transportation: `Distance/transportation`,
      financial_barriers: `Financial barriers`,
      lack_available_services: `Lack of available services`,
      security_concerns: `Security concerns`,
      lack_documentation: `Lack of documentation`,
      stigma: `Stigma`,
      dk: `I don't know`,
      other: `Other`,
    },
    tc_major_stress_factors: {
      security_situation: `Security situation`,
      displacement: `Displacement`,
      financial_difficulties: `Financial difficulties`,
      health_concerns: `Health concerns`,
      lack_basic_services: `Lack of basic services`,
      housing_conditions: `Housing conditions`,
      family_related_issues: `Family-related issues`,
      uncertainty_future: `Uncertainty about the future`,
      other: `Other`,
    },
    tc_coping_strategies: {
      social_support: `Social/family support`,
      communication_friends: `Communication with friends`,
      religious_practices: `Religious/spiritual practices`,
      physical_activity: `Physical activity/Hobbies`,
      professional_support: `Professional support`,
      medication: `Medication`,
      avoiding_stressful: `Avoiding stressful situations`,
      work: `Work`,
      nothing: `Nothing from listed above`,
      pna: `Prefer not to answer`,
      other: `Other`,
    },
    immediate_family: {
      everyone_here: `Everyone is here`,
      someone_missing: `Someone is missing`,
      pna: `Prefer not to answer`,
    },
    separated_you: {
      spouse_partner: `Spouse/partner`,
      child: `Child (under 18)`,
      parent: `Parent`,
      sibling: `Sibling`,
      grandparent: `Grandparent`,
      grandchild: `Grandchild`,
      not_relative: `Someone else in our care (not a relative)`,
      pna: `Prefer not to answer`,
      other_relative: `Other relative`,
    },
    person_stayed_behind: {
      not_want_leave: `They chose to stay and did not want to leave`,
      someone_not_travel: `They were caring for someone who could not travel (elderly relative, sick family member)`,
      stay_work: `They needed to stay for work, or to protect our home or animals`,
      no_room_vehicle: `There was no more room in the vehicle/transport`,
      separated_chaos: `We got separated in the chaos or crowd while leaving/travelling`,
      stopped_checkpoint: `They were stopped at a checkpoint or by authorities and could not continue`,
      taken_detained: `They were taken or detained`,
      different_routes: `We chose different routes for safety reasons`,
      mobilization_fear: `Fear of mobilization`,
      dk: `We don't know`,
      pna: `Prefer not to answer`,
      other: `Something else`,
    },
    main_reason_left: {
      direct_attack: `Direct attack (shelling/drone/missile)`,
      mandatory_evacuation_order: `Mandatory evacuation order`,
      front_line_approaching: `Front line approaching`,
      landmines: `Landmines-UXO in the area`,
      home_destroyed: `Home destroyed`,
      unsafe_conditions: `Unsafe/unlivable conditions`,
      lack_essential_services: `Lack of essential services (including energy/water)`,
      pna: `Prefer not to answer`,
      other: `Other`,
    },
    how_travel_here: {
      own_vehicle: `Own vehicle`,
      public_transport: `Public transport`,
      organized_evacuation: `Organized evacuation transport`,
      foot: `Foot`,
      other: `Other`,
    },
    during_journey_happen: {
      shelling: `Came under shelling, drone, or missile attack`,
      area_landmines: `Passed through an area with landmines or unexploded ordnance`,
      stopped_checkpoint: `Were stopped, questioned, or delayed at a checkpoint`,
      witnessed_violence: `Witnessed violence or harm to someone else`,
      presence_armed: `Felt threatened by the presence of armed or security actors`,
      harassed: `Were harassed or mistreated by someone during the journey`,
      serious_accident: `Had a serious accident or transport breakdown`,
      other: `Something else made us feel unsafe`,
      none: `None of the above`,
      pna: `Prefer not to answer`,
    },
    lost_identity_documents: {
      lost_route: `Lost en route`,
      left_behind: `Left behind`,
      destroyed_damaged: `Destroyed or damaged`,
      never_had: `Never had them`,
      other: `Other`,
    },
    identity_documents_missing: {
      id_card: `Internal ID card (Ukrainian passport as ID card, or older paper passport book)`,
      foreign_passport: `Foreign biometric passport`,
      birth_certificate: `Birth certificate`,
      tax_number: `Taxpayer identification number (RNOKPP / "tax number")`,
      military_registration: `Military registration document`,
      drivers_licence: `Driver's licence`,
      marriage_certificate: `Marraige certificate`,
      pension_cetrificate: `Pension certificate`,
    },
    go_after_tc: {
      yes: `Yes, we have a destination`,
      no: `No, not yet decided`,
      hopping_stay: `Hoping to stay in this area if possible`,
      no_options: `No available options / Nowhere to go`,
      pna: `Prefer not to answer`,
    },
    oblast_after_tc: {
      aroc: `Autonomous Republic of Crimea`,
      vinnytska: `Vinnytsia`,
      volynska: `Volyn`,
      dnipropetrovska: `Dnipropetrovsk`,
      donetska: `Donetsk`,
      zhytomyrska: `Zhytomyr`,
      zakarpatska: `Zakarpattia`,
      zaporizka: `Zaporizhzhia`,
      'ivano-frankivska': `Ivano-Frankivsk`,
      kyivska: `Kyiv`,
      kirovohradska: `Kirovohrad`,
      luhanska: `Luhansk`,
      lvivska: `Lviv`,
      mykolaivska: `Mykolaiv`,
      odeska: `Odesa`,
      poltavska: `Poltava`,
      rivnenska: `Rivne`,
      sumska: `Sumy`,
      ternopilska: `Ternopil`,
      kharkivska: `Kharkiv`,
      khersonska: `Kherson`,
      khmelnytska: `Khmelnytskyi`,
      cherkaska: `Cherkasy`,
      chernivetska: `Chernivtsi`,
      chernihivska: `Chernihiv`,
      kyiv_city: `Kyiv City`,
      sevastopol: `Sevastopol`,
      outside_ukraine: `Outside of Ukraine`,
    },
    assistance_received_tc: {
      cash: `Cash assistance`,
      legal_aid: `Legal aid`,
      pss: `Mental health and psychosocial support`,
      child_protection: `Child Protection support`,
      gbv: `GBV support`,
      nfi: `Non food item support`,
      other: `Other`,
    },
    origin_place_home_damage: {
      yes: `Yes`,
      no: `No`,
      idk: `I don't know`,
      pna: `Prefer not to answer`,
    },
    tc_shelter: {
      yes: `Yes`,
      partially: `Partially`,
      no: `No`,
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
      ben_det_hh_size: _.ben_det_hh_size ? +_.ben_det_hh_size : undefined,
      count_children: _.count_children ? +_.count_children : undefined,
      hh_char_hh_det: _['hh_char_hh_det']?.map(extractQuestionName).map((_: any) => {
        _['hh_det_age'] = _.hh_det_age ? +_.hh_det_age : undefined
        return _
      }),
      main_cause_displacement: _.main_cause_displacement?.split(' '),
      possible_remain_area: _.possible_remain_area?.split(' '),
      hh_separated_you: _.hh_separated_you?.split(' '),
      feel_less_safe_yes: _.feel_less_safe_yes?.split(' '),
      main_factor_safety: _.main_factor_safety?.split(' '),
      need_most_damage: _.need_most_damage?.split(' '),
      not_applied_compensation: _.not_applied_compensation?.split(' '),
      documentation_missing: _.documentation_missing?.split(' '),
      missing_civil_documents: _.missing_civil_documents?.split(' '),
      doc_accomodation_some: _.doc_accomodation_some?.split(' '),
      state_social_assistance: _.state_social_assistance?.split(' '),
      tried_help_needed_yes: _.tried_help_needed_yes?.split(' '),
      happened_result_not: _.happened_result_not?.split(' '),
      confusing_information_yes: _.confusing_information_yes?.split(' '),
      household_best_describes: _.household_best_describes?.split(' '),
      biggest_obstacle_work: _.biggest_obstacle_work?.split(' '),
      experienced_problems_employment: _.experienced_problems_employment?.split(' '),
      barriers_mental_health: _.barriers_mental_health?.split(' '),
      major_stress_factors: _.major_stress_factors?.split(' '),
      coping_strategies: _.coping_strategies?.split(' '),
      separated_you: _.separated_you?.split(' '),
      when_leave: _.when_leave ? new Date(_.when_leave) : undefined,
      main_reason_left: _.main_reason_left?.split(' '),
      during_journey_happen: _.during_journey_happen?.split(' '),
      identity_documents_missing: _.identity_documents_missing?.split(' '),
      assistance_received_tc: _.assistance_received_tc?.split(' '),
      tc_barriers_mental_health: _.tc_barriers_mental_health?.split(' '),
      tc_major_stress_factors: _.tc_major_stress_factors?.split(' '),
      tc_coping_strategies: _.tc_coping_strategies?.split(' '),
    }) as T
}
