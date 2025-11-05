type Profile = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
  linkedin?: string;
  resumeText?: string;
};

function findBestInput(
  inputs: HTMLInputElement[],
  candidates: (el: HTMLInputElement) => number,
) {
  return (
    inputs
      .map((i) => ({ i, score: candidates(i) }))
      .sort((a, b) => b.score - a.score)[0]?.i || null
  );
}

function scoreForName(input: HTMLInputElement) {
  const nameHints = (
    input.name +
    " " +
    input.id +
    " " +
    input.placeholder +
    " " +
    (document.querySelector(`label[for="${input.id}"]`)?.textContent || "")
  ).toLowerCase();
  let score = 0;
  if (/\bname\b/.test(nameHints)) score += 4;
  if (/\bfirst\b/.test(nameHints)) score += 3;
  if (/\blast\b/.test(nameHints) || /\bsurname\b/.test(nameHints)) score += 3;
  if (
    input.autocomplete === "given-name" ||
    input.autocomplete === "family-name"
  )
    score += 5;
  return score;
}

// @ts-ignore
// TODO: use this function
function fillProfile(profile: Profile) {
  // eslint-disable-line
  const inputs = Array.from(
    document.querySelectorAll("input, textarea"),
  ) as HTMLInputElement[];
  const firstInput = findBestInput(inputs, scoreForName);
  if (firstInput && profile.firstName) {
    firstInput.focus();
    firstInput.value = profile.firstName;
    firstInput.dispatchEvent(new Event("input", { bubbles: true }));
  }
  // email
  const emailInput = inputs.find(
    (i) =>
      /email|e-mail/.test((i.name + i.id + i.placeholder).toLowerCase()) ||
      i.autocomplete === "email",
  );
  if (emailInput && profile.email) {
    emailInput.value = profile.email;
    emailInput.dispatchEvent(new Event("input", { bubbles: true }));
  }
  // phone, etc. same pattern...
}
