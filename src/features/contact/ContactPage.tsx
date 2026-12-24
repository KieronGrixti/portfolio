import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import ContactForm from './ContactForm/ContactForm';
import { CONTACT_LINKS } from './contactContent';
import { draftFieldChanged, submissionReset, submitContact } from './contactSlice';
import styles from './ContactPage.module.css';

// CONTAINER: connects the presentational ContactForm to the Redux contact slice
const ContactPage: React.FC = () => {
    const dispatch = useAppDispatch();
    const { draft, status, error } = useAppSelector((state) => state.contact);

    const links = [
        {
            href: `mailto:${CONTACT_LINKS.email}`,
            label: 'Email',
            value: CONTACT_LINKS.email,
            icon: <EmailOutlinedIcon />,
            external: false,
        },
        {
            href: CONTACT_LINKS.linkedin,
            label: 'LinkedIn',
            value: CONTACT_LINKS.linkedinLabel,
            icon: <LinkedInIcon />,
            external: true,
        },
        {
            href: CONTACT_LINKS.github,
            label: 'GitHub',
            value: CONTACT_LINKS.githubLabel,
            icon: <GitHubIcon />,
            external: true,
        },
    ];

    return (
        <>
            <title>Contact · Kieron Grixti</title>

            <section className={styles.intro} aria-labelledby="contact-title">
                <div className="container">
                    <SectionHeading
                        level={1}
                        id="contact-title"
                        eyebrow="// contact"
                        title="Let's work together"
                        description="Got an internship, a freelance project or just a question? Send me a message and I'll get back to you."
                    />
                </div>
            </section>

            <section className={styles.band} aria-label="Contact options">
                <div className={`container ${styles.layout}`}>
                    <div className={styles.links}>
                        <h2 className={styles.linksTitle}>Find me online</h2>
                        <ul className={styles.linkList}>
                            {links.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className={styles.linkCard}
                                        {...(link.external
                                            ? { target: '_blank', rel: 'noopener noreferrer' }
                                            : {})}
                                    >
                                        <span className={styles.linkIcon} aria-hidden="true">
                                            {link.icon}
                                        </span>
                                        <span className={styles.linkText}>
                                            <span className={styles.linkLabel}>{link.label}</span>
                                            <span className={styles.linkValue}>{link.value}</span>
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.formWrap}>
                        <ContactForm
                            values={draft}
                            status={status}
                            errorMessage={error}
                            onFieldChange={(field, value) =>
                                dispatch(draftFieldChanged({ field, value }))
                            }
                            onSubmit={(values) => dispatch(submitContact(values))}
                            onStatusReset={() => dispatch(submissionReset())}
                        />
                    </div>
                </div>
            </section>
        </>
    );
};

export default ContactPage;
