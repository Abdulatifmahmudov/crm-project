<?php

namespace App\Entity;

use ApiPlatform\Metadata\ApiResource;
use Symfony\Component\Serializer\Attribute\Groups;
use App\Repository\CustomerRepository;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Constraints as Assert;


#[ApiResource(
    normalizationContext: ['groups' => ['customer:read']],
    denormalizationContext: ['groups' => ['customer:write']],
)]
#[ORM\Entity(repositoryClass: CustomerRepository::class)]
class Customer
{
    #[Groups(['customer:read'])]
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[Groups(['customer:read','customer:write'])]
    #[ORM\Column(length: 255)]
    private ?string $name = null;

    #[Groups(['customer:read','customer:write'])]
    #[ORM\Column(length: 255)]
    private ?string $email = null;

    #[Groups(['customer:read','customer:write'])]
    #[ORM\ManyToOne(inversedBy: 'customers')]
    #[ORM\JoinColumn(nullable: false)]
    private ?Company $company = null;


    #[ORM\Column(nullable: true)]
    #[Groups(['customer:read'])]
    private ?\DateTimeImmutable $lastActivity = null;

    public function __construct()
    {
        $this->lastActivity = new \DateTimeImmutable();
    }

    public function getLastActivity(): ?\DateTimeImmutable
    {
        return $this->lastActivity;
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getName(): ?string
    {
        return $this->name;
    }

    public function setName(string $name): static
    {
        $this->name = $name;

        return $this;
    }

    public function getEmail(): ?string
    {
        return $this->email;
    }

    public function setEmail(string $email): static
    {
        $this->email = $email;

        return $this;
    }

    public function getCompany(): ?Company
    {
        return $this->company;
    }

    public function setCompany(?Company $company): static
    {
        $this->company = $company;

        return $this;
    }
}
