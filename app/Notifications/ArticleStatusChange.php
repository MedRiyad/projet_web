<?php

namespace App\Notifications;

use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\DatabaseMessage;
use App\Models\Article;

class ArticleStatutChange extends Notification
{
    protected $article;

    public function __construct(Article $article)
    {
        $this->article = $article;
    }

    public function via($notifiable)
    {
        return ['database'];
    }

    public function toDatabase($notifiable)
    {
        return [
            'article_id'  => $this->article->id,
            'titre'       => $this->article->titre,
            'statut'      => $this->article->statut,
            'message'     => $this->getMessage(),
        ];
    }

    private function getMessage()
    {
        switch ($this->article->statut) {
            case 'en_evaluation':
                return 'Votre article est en cours d\'évaluation.';
            case 'accepte':
                return 'Félicitations ! Votre article a été accepté.';
            case 'rejete':
                return 'Votre article a été rejeté.';
            case 'correction':
                return 'Des corrections sont demandées pour votre article.';
            default:
                return 'Le statut de votre article a changé.';
        }
    }
}