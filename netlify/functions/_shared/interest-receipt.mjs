// Shared content for the one-time registration receipt. No marketing campaign or AI required.
const SITE='https://theorthodoxlens.org';
export const interestFeatures=Object.freeze([
 ['Film of the Month','A featured, approved edifying film, with guidance to help you decide whether it is right for your family.'],
 ['Recently Published Reviews','Discover the latest approved reviews, with age guidance and content advisories.'],
 ['Family Movie Night','More thoughtfully selected films to explore together as a family.'],
 ['Watch with Discernment','A Christian reflection for the month, grounded in Scripture and informed by the Orthodox tradition.'],
 ['Discuss Together','Questions to encourage meaningful family conversations after watching.']
]);
const intro='Discover meaningful stories, reflect on your faith and make thoughtful entertainment choices together as a family.';
const status='Your interest in our future newsletter, The Monthly Lens, has been registered. Thank you for helping us shape what comes next.';
const pause='The newsletter has not launched yet. This is a one-time confirmation, not the start of recurring emails.';
const disclaimer='The Orthodox Lens is an independent family movie review project from a Coptic Orthodox perspective, not an official church publication.';
const subject='Your interest has been registered | The Orthodox Lens';
export function renderInterestReceipt(){
 const textContent=['THE ORTHODOX LENS','WATCH WITH DISCERNMENT','INTEREST REGISTERED','Stories shape us.',status,intro,'What we hope to bring you',...interestFeatures.map(([title,description])=>title+' — '+description),pause,'Explore movie reviews: '+SITE+'/#browse',disclaimer,'If you did not request this, you may disregard this message.','Faith. Film. Discernment.',SITE].join('\n\n');
 const sections=interestFeatures.map(([title,description],index)=>`<tr><td style="padding:16px 0;border-bottom:1px solid #e5e6e0;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td width="48" valign="top" style="padding-top:2px;"><span style="display:inline-block;font:bold 12px Arial,sans-serif;color:#2d6553;background:#e8eee8;padding:8px 9px;border-radius:5px;">0${index+1}</span></td><td valign="top"><h3 style="margin:0 0 5px;font:bold 19px Georgia,serif;color:#152527;">${title}</h3><p style="margin:0;color:#637273;font:14px/1.65 Arial,sans-serif;">${description}</p></td></tr></table></td></tr>`).join('');
 const htmlContent=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${subject}</title></head><body style="margin:0;padding:0;background:#f6f4ee;color:#152527;font:16px/1.65 Arial,sans-serif;">
 <div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;">Your interest is registered. Discover five features we hope to bring you in The Monthly Lens.</div>
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#f6f4ee"><tr><td align="center" style="padding:20px 10px;">
 <!--[if mso]><table role="presentation" width="600" cellspacing="0" cellpadding="0"><tr><td><![endif]-->
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#fffefa" style="max-width:600px;border:1px solid #e5e6e0;">
 <tr><td align="center" bgcolor="#101d1f" style="background:#101d1f;padding:32px 18px 26px;border-bottom:4px solid #cda86b;color:#fffefa;">
 <div style="font:54px/1 Georgia,serif;color:#cda86b;margin:0 0 12px;">✣</div>
 <div style="font:bold 24px/1.3 Georgia,serif;color:#fffefa;letter-spacing:1px;">THE ORTHODOX LENS</div>
 <p style="margin:10px 0 0;color:#cda86b;font:bold 10px/1.6 Arial,sans-serif;letter-spacing:3px;">WATCH WITH DISCERNMENT</p></td></tr>
 <tr><td style="padding:30px 24px 12px;">
 <p style="margin:0 0 12px;color:#2d6553;font:bold 11px/1.6 Arial,sans-serif;letter-spacing:1.5px;">INTEREST REGISTERED · THE MONTHLY LENS</p>
 <h1 style="margin:0 0 16px;font:bold 34px/1.2 Georgia,serif;color:#152527;">Stories shape us.</h1>
 <p style="margin:0 0 12px;font:bold 18px/1.4 Georgia,serif;color:#2d6553;">Thank you for registering your interest.</p>
 <p style="margin:0 0 12px;">${status}</p><p style="margin:0;">${intro}</p></td></tr>
 <tr><td style="padding:20px 24px 8px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td bgcolor="#f6f4ee" style="padding:15px 17px;border-left:3px solid #cda86b;"><p style="margin:0;font:bold 13px/1.5 Arial,sans-serif;color:#2d6553;">A preview of what's to come</p><p style="margin:5px 0 0;font:14px/1.65 Arial,sans-serif;color:#152527;">${pause}</p></td></tr></table></td></tr>
 <tr><td style="padding:20px 24px 12px;"><h2 style="margin:0 0 4px;font:bold 25px/1.3 Georgia,serif;">What we hope to bring you</h2><p style="margin:0 0 4px;color:#637273;font:14px/1.65 Arial,sans-serif;">Future editions may include these five sections:</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0">${sections}</table></td></tr>
 <tr><td align="center" style="padding:20px 24px 28px;"><p style="margin:0 0 16px;color:#637273;font:14px/1.6 Arial,sans-serif;">In the meantime, explore the reviews already available on The Orthodox Lens.</p><table role="presentation" cellspacing="0" cellpadding="0"><tr><td bgcolor="#cda86b" align="center" style="border-radius:5px;mso-padding-alt:13px 22px;"><a href="${SITE}/#browse" style="display:inline-block;padding:13px 22px;color:#152527;text-decoration:none;font:bold 14px Arial,sans-serif;">Explore movie reviews →</a></td></tr></table></td></tr>
 <tr><td align="center" bgcolor="#101d1f" style="background:#101d1f;padding:24px;color:#d8e5db;font:12px/1.7 Arial,sans-serif;"><p style="margin:0 0 4px;"><a href="${SITE}/" style="color:#cda86b;font-weight:bold;letter-spacing:1px;text-decoration:none;">THEORTHODOXLENS.ORG</a></p><p style="margin:0 0 14px;color:#cda86b;">Faith. Film. Discernment.</p><p style="margin:0 0 9px;">${disclaimer}</p><p style="margin:0;">If you did not request this, you may disregard this message.</p></td></tr>
 </table><!--[if mso]></td></tr></table><![endif]--></td></tr></table></body></html>`;
 return {subject,textContent,htmlContent};
}
